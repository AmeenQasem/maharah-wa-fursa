import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AssessmentPage } from "@/routes/_authenticated/_seeker/-components/AssessmentPage";

const mocks = vi.hoisted(() => ({ extract: vi.fn(), confirm: vi.fn(), navigate: vi.fn(), refresh: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@tanstack/react-router", () => ({ useNavigate: () => mocks.navigate }));
vi.mock("@/features/journey/journey.functions", () => ({ extractSkills: mocks.extract, confirmSkills: mocks.confirm }));
vi.mock("@/features/journey/useJourney", () => ({ useJourney: () => ({ data: { skills: [] }, isPending: false }), useRefreshJourney: () => mocks.refresh, errorText: (e: Error) => e.message }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), message: vi.fn() } }));

beforeEach(() => {
  vi.clearAllMocks();
  mocks.extract.mockResolvedValue({ skills: [], model: "test" });
  mocks.confirm.mockResolvedValue({ status: "no_dataset" });
});
afterEach(cleanup);

describe("assessment fallback flow", () => {
  it("skips AI on short input and confirms multiple self-reported skills", async () => {
    render(<AssessmentPage />);
    fireEvent.change(screen.getByLabelText("نص السيرة الذاتية (CV)"), { target: { value: "أب" } });
    fireEvent.click(screen.getByRole("button", { name: "استخراج المهارات" }));
    expect(mocks.extract).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole("textbox", { name: "البحث عن مهارة" }), { target: { value: "خيا" } });
    fireEvent.click(screen.getByRole("checkbox", { name: /الخياطة/ }));
    fireEvent.change(screen.getByRole("textbox", { name: "البحث عن مهارة" }), { target: { value: "المقاسات" } });
    fireEvent.click(screen.getByRole("checkbox", { name: /أخذ المقاسات/ }));
    fireEvent.click(screen.getByRole("button", { name: "تأكيد المهارات ومطابقة الفرص" }));
    await waitFor(() => expect(mocks.confirm).toHaveBeenCalled());
    expect(mocks.confirm.mock.calls[0]?.[0].data.skills).toEqual([
      expect.objectContaining({ name: "الخياطة", source: "manual", level: "unspecified" }),
      expect.objectContaining({ name: "أخذ المقاسات", source: "manual", level: "unspecified" }),
    ]);
    await waitFor(() => expect(mocks.navigate).toHaveBeenCalledWith({ to: "/opportunities" }));
  });
  it("runs AI for three characters and offers selectable skills on an empty result", async () => {
    render(<AssessmentPage />);
    fireEvent.change(screen.getByLabelText("نص السيرة الذاتية (CV)"), { target: { value: "SQL" } });
    fireEvent.click(screen.getByRole("button", { name: "استخراج المهارات" }));
    await waitFor(() => expect(mocks.extract).toHaveBeenCalledWith({ data: { cvText: "SQL" } }));
    fireEvent.click(await screen.findByRole("checkbox", { name: /Excel/ }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Excel/ }));
    expect(screen.getByRole("button", { name: "تأكيد المهارات ومطابقة الفرص" })).toBeDisabled();
  });
});