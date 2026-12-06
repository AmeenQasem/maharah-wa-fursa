import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";
import type { Database } from "@/integrations/supabase/types";

/** Opt-in: use two disposable, already-onboarded accounts; never production user credentials. */
const fixturePath = process.env["FOUNDATION_ACCESS_FIXTURE"];
type Fixture = { url: string; key: string; members: Array<{ id: string; token: string; role: "job_seeker" | "employer" }> };
describe.skipIf(!fixturePath)("live foundation access isolation", () => {
  const fixture: Fixture | null = fixturePath ? JSON.parse(readFileSync(fixturePath, "utf8")) : null;
  if (!fixture) return;
  const client = (token?: string) => createClient<Database>(fixture.url, fixture.key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { headers: token ? { Authorization: `Bearer ${token}` } : {} },
  });
  const anonymous = client();
  for (const table of ["profiles", "user_roles"] as const) {
    it(`denies anonymous reads of ${table}`, async () => {
      const result = await anonymous.from(table).select("*");
      expect(Boolean(result.error)).toBe(true);
    });
  }
  for (const member of fixture.members) {
    const other = fixture.members.find((row) => row.id !== member.id);
    if (!other) throw new Error("Two distinct disposable test members are required");
    const own = client(member.token);
    it(`${member.role} reads their own profile but not another account`, async () => {
      const allowed = await own.from("profiles").select("id").eq("id", member.id);
      const hidden = await own.from("profiles").select("id").eq("id", other.id);
      expect(Boolean(allowed.error)).toBe(false);
      expect(allowed.data?.length).toBe(1);
      expect(Boolean(hidden.error)).toBe(false);
      expect(hidden.data?.length).toBe(0);
    });
    it(`${member.role} reads only their own role rows`, async () => {
      const allowed = await own.from("user_roles").select("role").eq("user_id", member.id);
      const hidden = await own.from("user_roles").select("role").eq("user_id", other.id);
      expect(allowed.data?.map((row) => row.role)).toEqual([member.role]);
      expect(hidden.data?.length).toBe(0);
    });
    it(`${member.role} cannot update another profile`, async () => {
      const result = await own.from("profiles").update({ full_name: "Forbidden cross-account write" }).eq("id", other.id).select("id");
      expect(Boolean(result.error)).toBe(false);
      expect(result.data?.length).toBe(0);
    });
    it(`${member.role} can edit their own profile and read it back`, async () => {
      const before = await own.from("profiles").select("full_name").eq("id", member.id).single();
      if (!before.data) throw new Error("Fixture profile is missing");
      const original = before.data.full_name;
      try {
        const result = await own.from("profiles").update({ full_name: "Disposable access verification" }).eq("id", member.id);
        expect(Boolean(result.error)).toBe(false);
        const saved = await own.from("profiles").select("full_name").eq("id", member.id).single();
        expect(saved.data?.full_name).toBe("Disposable access verification");
      } finally {
        const restored = await own.from("profiles").update({ full_name: original }).eq("id", member.id);
        if (restored.error) throw new Error("Could not restore disposable profile");
      }
    });
    it(`${member.role} cannot directly insert an admin role`, async () => {
      const result = await own.from("user_roles").insert({ user_id: member.id, role: "admin" });
      expect(Boolean(result.error)).toBe(true);
    });
    it(`${member.role} cannot directly update their role`, async () => {
      const result = await own.from("user_roles").update({ role: "admin" }).eq("user_id", member.id);
      expect(Boolean(result.error)).toBe(true);
    });
    it(`${member.role} cannot directly delete their role`, async () => {
      const result = await own.from("user_roles").delete().eq("user_id", member.id);
      expect(Boolean(result.error)).toBe(true);
    });
    it(`${member.role} cannot select admin through onboarding`, async () => {
      const result = await own.rpc("choose_initial_role", { _role: "admin" });
      expect(Boolean(result.error)).toBe(true);
    });
    it(`${member.role} cannot choose a second role`, async () => {
      const result = await own.rpc("choose_initial_role", { _role: member.role === "employer" ? "job_seeker" : "employer" });
      expect(Boolean(result.error)).toBe(true);
    });
    it(`${member.role} cannot query another user's privileges`, async () => {
      const result = await own.rpc("has_role", { _user_id: other.id, _role: other.role });
      expect(Boolean(result.error)).toBe(false);
      expect(result.data).toBe(false);
    });
  }
});