# Project memory

## Product intent & audience

- Urdu-language public scheme/assistance portal: application form (Easypaisa/JazzCash wallet number), status check, FAQ, scheme guides, congratulations page.
- Separate admin dashboard screens (ads and some public UI hidden there).
- Audience is primarily mobile, Urdu-speaking users.
- New "نئی سرکاری اسکیمیں" page (`/new-schemes`): informational listing of 10 Punjab/federal government schemes (agriculture, solar, housing, BISP) with search + category filters; admin may edit descriptions/statuses later.

## Brand personality & voice

- Urdu copy throughout; RTL alignment required; production-quality, non-cookie-cutter design (see `.bolt/prompt`).
- Strict honesty policy: never overstate outcomes — no fake approvals, payments, registrations, deadlines, or amounts. Unverified schemes show "نئی رجسٹریشن کی تصدیق ابھی نہیں ہوئی۔"

## Visual design & UX direction

- React + Vite SPA, custom client-side router (not react-router); Tailwind, Lucide React icons, `@/` alias to `src/`.
- Responsive: one card/row mobile, multi-row desktop; rounded corners, subtle shadows.
- Green-and-white theme (existing, preserved); images vary per card (tractor, harvester, solar, irrigation, wheat, housing etc.).
- Reusable `src/components/AdBanner.tsx` (Adsterra): top banner, sidebar, rectangle, footer, Social Bar, Popunder — hidden on admin screens; never overlay ads on buttons/forms/content.
- Submit button disables with "بھیجا جا رہا ہے..." during processing.

## Decisions, constraints & rationale

- Existing pages/admin/dashboard must never be redesigned or modified; changes are additive only (per explicit user constraint, repeated for the new schemes page).
- New page data lives in a dedicated data file; statuses only "فعال" for verified schemes (Kisan Card Phase II, BISP active; others "انتظارِ اعلان").
- Placeholder button "اپلائی کرنے کی ویڈیو دیکھیں" on every card: no URL/video/redirect for now; shows "ویڈیو جلد دستیاب ہوگی" when tapped. Real video links will be supplied later — wire them then.
- Menu item added to hamburger (and desktop nav) after existing "سکیمیں" item; existing items (صفحہ اول، سکیمیں، Admin Page) unchanged.
- Application submission: DB function executable by anonymous users, rejects duplicates by mobile/wallet number; UI disables button while processing.
- `src/lib/lastApplication.ts`: safe storage helper (sessionStorage + in-memory fallback) shared by form and Congratulations page — sandboxed preview browsers block storage writes, which caused false errors after successful saves.
- Success flow: auto-navigate to "مبارک ہو" page on real save; honest Urdu error messages only; payment status "تصدیق زیر التواء" until admin approval.
- Third-party ad/verification code injected exactly as supplied (unmodified). Adsterra duplicate-load prevention via memory flag + DOM check. HilltopAds meta tag in `<head>`; Google Ads script also in head.
- Sandbox: `npm`/`npx` time out; verify edits by re-reading files. Site publishes automatically, no deploy step.

## Open questions & assumptions

- Video links for the 10 placeholder buttons pending from user; attach without changing card layout.
- Admin editing of new-page scheme descriptions/statuses deferred (user said don't modify admin yet) — confirm before adding.
- Exact brand colors/typography still not formally captured; existing green/white theme to be preserved.
- Additional ad slots (e.g., lower home page, or on the new schemes page) remain open.
- Admin route detection assumed via existing layout/routing structure; confirm if admin routes change.
- Watch for other storage-dependent code paths (sandboxed browsers block writes).
- Whether more third-party verification/monetization tags will be added (pattern of exact-as-provided injection established).