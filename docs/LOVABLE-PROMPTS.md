# برومبتات Lovable الجاهزة — مهارة وفرصة

> حسب `AGENTS.md`: تغييرات قاعدة البيانات والأسرار يديرها **Lovable فقط**. هذه البرومبتات تُنسخ كما هي في محرر Lovable، واحداً تلو الآخر، ويُراجع ناتج كل واحد قبل التالي.
> بعد كل برومبت: تأكد أن الموقع يعمل، ثم أخبر Claude ليراجع التغيير في GitHub.

---

## T-01 — توثيق قاعدة البيانات وسياسات الأمان في GitHub (الأولوية الأولى)

```
I need the complete database schema of this project versioned in GitHub so it can be reviewed and rebuilt.
Please make sure every existing table, function, trigger, enum and Row Level Security policy in the
Lovable Cloud database exists as plain SQL migration files under supabase/migrations/ in the repository,
exactly matching what is live now (profiles, user_roles, skill_assessments, candidate_skills, matching_runs,
learning_tasks, opportunity_datasets, opportunities, and the functions has_role, choose_initial_role,
handle_new_user, replace_my_skills, import_opportunity_dataset).
Do NOT change any behavior, data, or policy — this is documentation of the current state only.
Then update docs/DATABASE.md with a table listing each table, its RLS policies (who can select/insert/update/delete),
and each security-definer function. Tell me if any table has RLS disabled or a policy that allows access
beyond the owner/admin.
```

**معيار القبول:** مجلد `supabase/migrations/` في GitHub يحتوي كل الجداول والسياسات، و`DATABASE.md` محدث، ولا تغيير في سلوك الموقع.

---

## T-05 — إصلاح استعادة كلمة المرور

```
Please investigate and fix the password recovery flow end to end:
/auth/forgot-password → email link → /auth/reset-password → set new password → signed in and redirected.
Known issue from the project roadmap: a previously observed password-update failure was never investigated.
Check: the email redirect URL configured for recovery matches the published domain
(https://maharah-fursa-journey.lovable.app/auth/reset-password) and the preview domain; the recovery session
is detected after the link opens; updateUser({ password }) succeeds; errors show the Arabic message.
Do not weaken any security check. Add or update a unit test for the fix, and describe the root cause.
```

**معيار القبول:** مستخدم حقيقي يطلب رابطاً، يعيّن كلمة جديدة، ويدخل بها.

---

## T-06 — تشغيل اختبار عزل البيانات بين مستخدمَين

```
The test src/test/database-isolation.integration.test.ts is skipped because it needs a live database.
Please tell me exactly which environment variables / test accounts it needs, and set up a safe way to run it
against a non-production (preview/test) database only — never against production user data.
The goal: prove that user A cannot read or modify user B's skill_assessments, candidate_skills,
matching_runs or learning_tasks.
```

**معيار القبول:** الاختبار يعمل وينجح على بيئة غير الإنتاج.

---

## T-10 — جداول المهام العملية (بعد اعتماد T-01)

```
Add the data model for practical skill tasks (accounting & finance track first), via a managed migration:
- practical_tasks(id, skill canonical name, title_ar, brief_ar, rubric jsonb, level, is_active, created_at) —
  readable by signed-in users, writable by admins only.
- task_submissions(id, user_id, task_id, answer text, attachment path nullable, status [submitted|reviewed],
  score numeric nullable, rubric_scores jsonb nullable, reviewer_id nullable, reviewed_at, created_at) —
  a job seeker can insert/read only their own rows; admins can read all and update review fields;
  nobody else has access.
Enable RLS on both tables with has_role() checks, add the migrations to supabase/migrations/,
and update docs/DATABASE.md. Do not build UI yet.
```

**معيار القبول:** الجداول موجودة بسياسات RLS موثقة في GitHub، ولا واجهة بعد.
