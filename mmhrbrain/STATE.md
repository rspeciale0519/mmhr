# MMHR — Current State

Updated: 2026-12-05. Public site (PR #49, `claude/project-thread-9rznrd`): old addresses redirect (308, in the proxy) and their 12 pages are deleted; Contact, Privacy and Terms wording updated; repeated list removed from "Answering the RFP"; stuck menu bar made solid. Type check, lint, 5,853 unit tests, and build passed. See journal/2026-12-05.md.

## Public site (2026-11-25, owner decisions)
- Menu pages: `/how-it-works`, `/why-its-free`, `/for-providers`, `/resources`. `/blog` and everything under `/resources/` stay blocked in `src/lib/launch-surface.ts` until built and approved. This replaces the "hide most public pages" part of the trim direction for these four pages only.
- Shared blocks live in `src/designs/cobalt/pages/`; each page's content is in `pages/<slug>/`. Page transitions wrap each `page.tsx` with `CobaltPageTransition`.
- Newsletter provider is Resend (`src/server/workflows/resend-newsletter-service.ts`). The footer signup shows only when `RESEND_API_KEY` and `RESEND_NEWSLETTER_SEGMENT_ID` are set at build time. Not yet configured; MMHR has no sending domain.
- Open: owner review of public copy; six-step order vs `docs/LAUNCH.md`; double opt-in decision. Next: Blog PR, then Resources content PR.

## Cobalt motion (2026-11-24)
- `/` hero uses `MatchDemo` (sample needs re-rank 12 masked sample providers) with a lazy three.js stage in `MatchStage.tsx`. Motion rules live in `src/designs/cobalt/motion.css`; every effect has a reduced-motion path.
- Owner direction: client questionnaire gets guided steps with a live match preview; vendor RFP form gets a fast-answer mode with no 3D. Vendor form work waits for PR #47.
- Open: real iPhone check of the 3D stage.

## Cobalt UI (2026-11-24)
- Pulse remains in `src/designs/pulse/` but `/` renders `CobaltBody`.
- Primary buttons ship `#1E3AD4` → `#1730C9` so white text meets WCAG AA.
- Root cause of navy CTA text: unlayered `.co a { color: inherit }` (0,1,1) beat `.co-btn-p` (0,1,0) on Next.js `<Link>` buttons. Button-styled anchors are excluded; `a.co-btn-p` keeps `--co-on-primary` (#fff) for hover/focus/visited/active and `.dark`.
- iPhone overflow fix from 2026-11-23 is on `develop` (PR #45): glows clip in `.co-glows`.
- `/cobalt-preview` is development-only for screenshots. Production 404s it.
- Open: GitHub CI on the draft PR; do not merge. Signed-in run on a real stack remains open.

## Launch task 3 (2026-11-18)
- RFP email send-out, the vendor web form at `/rfp/[token]`, and staff tracking are built on branch `claude/project-thread-iu73pm` with migration 0180. The four checks passed in a cloud session. The database test is unverified until the GitHub integration job passes.
- Open: apply migration 0180 to staging with owner approval; set `RFP_FORM_LINK_SECRET` and the Resend variables; signed-in browser run of the staff screens. See journal/2026-11-18.md and docs/vendor-entry.md.

## Trim direction (owner-approved 2026-11-14)
- Goal: cut the system to one launch path (sign-up, intake, masked comparison, five choices, disclosure, approved RFP, vendor response).
- Keep Pulse and the current name. Hide finance, documents, demos, proposals, contracts, both galleries, and most public pages. Archive unused code to `archive/`; do not delete.
- Keep all 175 migrations, all tables, and the access rules. New work needs only login and organization checks unless it touches isolation, masking, commission secrecy, or staff login.
- Light work rule: four checks, one browser check, a short journal entry. Opus 5.5 subagents write the code.
- Next: trim task 2 (`docs/LAUNCH.md`), then task 3 (browser run of the launch path on the local stack). The 16-task list is in journal/2026-11-14.md.
- The sections below are earlier records. Trim task 15 replaces this file with one page.

## Earlier state (2026-10-28)
PRs #10 to #14 merged into `develop` (latest merge 209f078); develop CI run 40590935361 is green on all three jobs. At that time the main checkout was on `develop` and was the only worktree (journal/2026-10-28.md). A separate local package-fix worktree now exists. `origin` uses HTTPS. Head branch `codex/full-delivery-verification` kept (mmhr-gallery.vercel.app follows it). Gallery review tools remain live on preview mmhr-czz7wdawp with Neon storage.

## Customer comparison investigation
- November 10: the previously denied modeled request used an older command, not the customer screen. An isolated seven-test database file passed a no-MFA customer flow from intake creation through five choices. A modeled existing fictional customer also created a draft in a rolled-back local test. Browser verification waits for the expired worker-login decision. A separate local stack needs additional isolation, setup, and browser verification; see journal/2026-11-10.md.

## Current project checks
- November 8: type check, lint, secret scan and integration inventory passed. Audit found one high advisory. Owner approved a local package fix and branch; the separate fix passes the high audit threshold, type check, lint, 6,452 tests, and a build with local placeholders. Commit 84ffdcf was uploaded; GitHub develop already includes the same fix. Local develop is seven commits behind and remains unchanged. Owner approved a separate test copy at b575c9d; 6,453 tests and the placeholder build passed. GitHub still matched that commit after testing. All three GitHub CI jobs failed to start because an Actions budget prevented use. Original suite: 6,434 passed and 18 local-service tests failed; both affected files passed separately with access. Original build stalled and was stopped. The corrected fix-branch suite passed 6,452 tests. The owner approved and uploaded local commit 84ffdcf. GitHub develop already has the same package version; its dependency snapshot passes the high audit threshold with 18 lower-severity findings. Fix-worktree status still lists SQL paths despite no normal content diff. See journal/2026-11-08.md.

## Read-only scoring check
- November 10: the unchanged parity helper passed an isolated integration run but failed a direct local read-only check. The approved helper repair passed both paths; nine isolated publication tests, types, lint, and 57 access checks passed. The full unit rerun passed 6,476 tests. See journal/2026-11-10.md.

## Conflicting feature evidence
- November 10: the customer matrix now flags a match with unsupported coverage for review. The score is unchanged; the correct meaning, scoring and historical compatibility remain open. A fictional browser preview and a replacement full unit run of 6,478 tests passed. The signed customer flow remains unverified. See journal/2026-11-10.md.

## New coverage scoring prototype
- November 10: migration 0174 is now applied locally after review, 13 isolated tests, and a rollback rehearsal. All 175 migrations are recorded; 197 table fingerprints and nine legacy comparison results stayed unchanged. Staff format 3 wiring and signed browser verification remain open. The owner requested a GitHub handoff to Claude. See docs/claude-handoff-2026-11-10.md.

## Delivery and module conditions
- November 8: synthetic checks showed labels alone do not enforce delivery or module conditions. The saved BambooHR add-on has approved scope and coverage; a restriction requires the customer's saved willingness. Yes/no/unknown controls passed. General enforcement and partner cases remain open. See journal/2026-11-08.md.

## Estimate scope prototype
- November 10: worktree code adds customer count and versioned estimate reads. Migration 0173 was applied locally after a rollback rehearsal; 197 checked table fingerprints, five choices, prior history, and checked permissions remained unchanged. A clean full unit rerun passed 6,476 tests after repairs. Nine isolated saved-choice and migration-history tests passed. Browser verification awaits the local worker-login decision. See journal/2026-11-10.md.

## Modeled organization permission
- November 8: a read-only permission check allowed the fictional customer organization and denied a separate catalog organization. This is not a public endpoint or full cross-customer isolation test. See journal/2026-11-08.md.

## Saved publication scoring
- November 8: eight fictional version 7 options matched application scoring, evidence dates, and format-2 ordering. Their results were unchanged across 144 fictional commercial variations; relevant-fact controls changed scores. Expiry and saved-digest boundaries passed. Other customers and hosted behavior remain unverified. See journal/2026-11-08.md.

## Paginated customer database reads
- November 8: signed local app reads returned eight masked options over three pages and five saved choices. Both fictional customers read their own intakes and were denied each other through the app. Only one intake has a publication. Two published comparisons and hosted checks remain open. See journal/2026-11-08.md.

## Signed customer masking
- November 8: signed customer API and page HTML hid eight checked identities. A rolled-back simulated discussion revealed only the selected provider and preserved audit. The browser showed eight options and five choices. Signed disclosure, full browser network capture, and hosted behavior remain open. See journal/2026-11-08.md.

## Simultaneous selection retry
- November 9: the retry and evaluation audit repairs are applied locally. All 171 old history rows and fingerprints of 197 data tables remain unchanged. Modeled fictional customer and staff checks passed. Four old file checksums remain unexplained; signed browser and hosted checks remain open. See journal/2026-11-09.md.

## Local RFP approval policy
- November 8: rolled-back tests confirmed staff self-approval with the local setting off and simulated a different reviewer with it on. The actual setting remained off. The app displays the setting but cannot change it. Signed and hosted checks remain open. See journal/2026-11-08.md.

## Cross-customer database access
- November 8: modeled claims passed an own-publication control and five cross-customer denials in a rolled-back transaction. Verified local sessions received four cross-customer read denials and a selection authority denial. Both fictional customers accessed their own records and were denied the other direction. The second record is now a submitted fictional intake with one payroll requirement and no publication. New sessions were closed, earlier sessions and five saved choices remained. The second test customer is submitted but neither fictional staff account has access; current authority rules prevent the two staff from granting access to each other. November 10: an isolated test passed with two published fictional comparisons and saved choices, including cross-customer and mixed-ID denials. Signed two-publication and hosted tests remain open. See journal/2026-11-08.md.

## Current matching tests
- November 8: 11 matching, comparison and selection unit files and 165 tests passed. This does not verify database integration or customer publication. See journal/2026-11-08.md.

## Historical customer check
- November 8: the signed local app denied a stale version 2 comparison and new selection while preserving the version 1 choice. The source of staleness and recovery by republishing remain unverified. See journal/2026-11-08.md.

## Remaining provider source review
- November 10: reviewed Paylocity, Paycom, and isolved official sources and recorded four proposed review items with summary hashes. No catalog records were created or approved. Configuration, service path, jurisdictions, permitted source use, and terms remain open. See docs/phase1-vendor-fact-review-2026-09-15.md.

## Active Gusto review
- GUSTO-02/03 and RIPPLING-02/03 remain unreviewed drafts. Owner-approved synthetic workflow_product_1 was retired through an audited staff-authorized command; seven options and one choice remain. No staff retirement UI exists. See journal/2026-11-08.md.

## Eight-product staff preview
- At 320px, document305/305 and matrix255/1264. Keyboard scrolling and last-option evidence open/close pass. The owner approved local publication. Fictional customer selections and the five-choice server limit passed; hosted behavior remains unverified. See docs/security/phase1-four-option-preview-2026-09-16.md.

## Estimate scope
- Read-only synthetic check returned a 25-person estimate for both 10- and 250-person inputs. UI shows estimate basis, but publication details do not match it to saved customer answers. Intake labels are free-form; historical read compatibility needs review. No real product has a published numeric estimate. Keep unsupported values Unknown. See journal/2026-11-08.md.

## Active comparison work (November 8)
- UKG-03 and ADP-02/03 are approved locally. Version 7 was published locally with eight real products, three matches and five unknown. Five fictional choices survived refresh; the server rejected a sixth. The customer phone view and current-publication response passed the stated masking checks. Exact retry replayed without duplicates; a changed retry was rejected. Direct customer product access returned 42501 and no records; full RLS verification remains open. Native loading and draft/submitted empty states passed on a separate fictional intake. Synthetic product retirement preserved history. See journal/2026-11-08.md and board task22.

## Current source check
- November 8 official ADP and UKG plan pages still support the recorded payroll plan facts. See docs/phase1-vendor-fact-review-2026-09-15.md. Saved approvals and source dates remain unchanged.

## Local approval task (November 8)
- November 8: eight local profiles and basic payroll facts are approved. All 50 research candidates remain listed. Four Gusto and Rippling scope and coverage records remain unreviewed drafts. See docs/phase1-vendor-fact-review-2026-09-15.md and journal/2026-11-08.md.
- Other scope and coverage remain open. Local fictional customer publication and selection passed later on November 8. No production action occurred.

## Historical local approval task (October 20)
- Owner approved five local profiles and UKG-02 evidence. Task50 is blocked by offline Docker; Windows denied service start. No approvals applied.
- Start Docker with Windows permission, then resume only these actions. Do not ask again. See journal/2026-10-20.md and shared board.

## Scope and authority
- Latest user direction: working core features first, then high-quality public and logged-in design, then further security and features.
- Owner approved roadmap v1.1 and started P0 on 2026-10-07. P0 is complete: the owner approved D1-D9 on 2026-10-07. D3, D7, D8 and D9 are applied (D9 as 719b1fd, merged with PR #10). P1 steps 1 to 4 are done (launch allowlist, migrations 0169-0170); step 5 changed: the owner chose to replace Pulse entirely. Twenty candidate designs live at /gallery (src/gallery), rounds 1 to 4; the owner picks one, then P1 applies it everywhere. The gallery now has ToddSpeciale4-style review tools (comment, pick, /gallery/final builder, /gallery/inbox) with a separate review database (GALLERY_REVIEW_DATABASE_URL); live on the Vercel preview with Neon review storage (GALLERY_REVIEW_DATABASE_URL, Preview only); public short address https://mmhr-gallery.vercel.app (branch domain; owner turned Vercel Authentication off on 2026-10-16, so all previews are public behind the release gate). Warning: mmhr.vercel.app serves the public July build (pre-gate), not a holding page (journal 2026-10-16). Owner rule: no full integration run until go-live on hosted staging.
- This direction supersedes the October3 full-platform-before-live instruction. Nine older documents now carry dated supersession notices; full rewrites follow launch.
- Financial-record management and private document storage are outside the requested MVP. Contracts and existing permission controls remain important.
- Do not resume superseded finance/parser/security expansion. Local migrations and checks are authorized within P0 and later phases.
- Approved on 2026-10-07: checkpoint commit and push (done), audit fix (done), port 3100 (done), Resend, Playwright dev dependency, staging at the end of P1. Still unapproved: other Git writes, cloud migrations, production actions, and real-data rehearsal.
- Exact braces package has local installation/testing approval. Parser acquisition, build, and activation have no approval.
- Brain sync and consolidation are not requested. Neither ran.
- Rename open (2026-10-07 20:23 EDT): the owner wants a new name to replace "MatchMaker HR." Round-2 top picks are Benchtrial, Blindfit, and Fitgap (journal/2026-10-08.md). No domain is bought and no brand text has changed yet.
- Shared project board (2026-10-07 20:52 EDT): .project-board/ (Git-ignored) tracks tasks, both agents' status, questions, and conflicts. Rules: "Shared project board" in AGENTS.md. Both agents follow it before each task.
- Known flaky test (2026-10-21, task 51): `r8-deal-follow-up-auth` "rejects changed, foreign and malformed queue cursors..." fails about 15% of runs on develop aaf9aee (edits the min-UUID task of a shared org). Test-only fix e7f740b is pushed in PR #12 (bugfix/r8-queue-cursor-flake -> develop). Merged into develop as 93f4bdd on 2026-10-24 (journal/2026-10-24.md).
- Release gap (2026-10-25): develop is about 176 commits ahead of `main`. The production release gate (`integration.yml`) still runs all 126 integration files, so it fails on the 23 excluded finance and document files. The owner decides this before a release to `main`.

- 2026-10-21: PR #11 (Cursor security scan) rebuilt on develop in `fix/security-scan-2026-10-17`: Next.js 16.4.2 for the 2026-10-14 advisories (16.3.8 is not patched), security headers, Secure and Lax session cookies without HttpOnly (the browser MFA client reads the cookie), consent cookie Secure, local email throttle 60s, CI `contents: read`. `npm audit fix` applied (vite 8.3.5, hono 4.13.13; lockfile only). Merged into develop as c4dca27 on 2026-10-21. Open: HSTS includeSubDomains, cloud Auth settings. See journal/2026-10-21.md.

## Evidence locations
- Current plan: .codex/plans/build-mvp-complete-ui-ux-roadmap-2026-10-06.md (v1.1, owner-approved). Current phase record: .codex/plans/build-mvp-p0-baseline-2026-10-07.md. P0 status: complete. Checkpoint commit 0b552be is pushed. Local dev port is 3100.
- Current journal: mmhrbrain/journal/2026-10-07.md. Earlier runtime evidence remains in the October 4 and 5 journals.
- Prior full state: mmhrbrain/archive/STATE-before-2026-10-06-1340.md.
- Current scratch: C:/Users/rob/.codex/visualizations/2026/10/04/01a10918-17c6-7272-b7a9-caedeac93d50.
- Earlier gates: docs/security/current-candidate-gates-2026-10-03.md.

## Current MVP planning checkpoint
- Read canonical PRD2.6 and TECH_STACK2.9, MVP checklist, phased delivery, pilot operating procedure, prior execution plan, October3 audit and core requirement gaps.
- Inspected current registration, home, workspace selection, customer intake/comparison/RFP, vendor inbox, staff evaluations/tasks, contract workflow, root router and Pulse styles/fonts.
- Source includes connected intake/comparison/RFP/response/demo/proposal/contract paths. This inspection does not certify current runtime success.
- Ordinary staff case operation, guided intake, shared navigation and consistent design remain the priority. Admin home is a link list; intake uses generic answer editors.
- Saved sequence P0–P5: scope and baseline; accounts/intake/staff cases; comparison/RFP/responses; demos/proposals/contracts; full Pulse design; verification and launch preparation.
- Keep contracts as selection/introduction/status/reference records; no legal contract execution, financial ledgers or private-file ingestion in MVP.
- Keep later code and failed evidence. No new framework, speculative security system, broad148-row audit, or finance/parser fixture expansion is needed before core feature work.
- Saved plan covers all launch screens, backend work, scope exclusions, acceptance, risks and approval points. All 27 local links and nine npm script names passed checks.
- No application code, canonical document, provider, database, permission or Git change occurred. No application tests or agents started. Stop for user approval.
- Last publicationV17 run passed189 pure cases18901ms, then strict types failed14633ms. Lint did not run. Captured known/direct/marker absence passed00:59:15UTC; unknown descendants remain unproved. Later isolated typing candidates are not MVP completion evidence.
- Oct 7 P0: unit 491 files/6346 tests pass; build pass; integration matrix pass; secrets pass for tracked and 755 untracked files; dependency audit FAILS (1 critical, 2 high, all build/CLI tools; fix needs D8). Local DB migrated 142->169 after a scratch backup. Integration run 01:31-07:19: 119/126 files, 1465/1492 tests pass; 5 failing files are excluded finance/documents (D9), r1-security fails on two finance tables without RLS policies, r4-rfp-notifications has a stale table baseline. Containers from six other projects keep running; port-proxy rules hold 3000-3005 (D7).

## Accepted receipt and existing delivery evidence
- Root0166 and0168 receipt corrections are integrated. SQL remains unapplied outside synthetic fixtures.
- Receipt V9 passed all61 Auth and15 history cases. Both wrappers closed exit0 with exact names/multiplicities.
- Both before/after guards checked6478 source files,6478 snapshot files,77742 dependency files, and junction identity.
- Auth report SHA860a1ef72289cbf29f976299a617731aff1653ea0cccaaff1e565d4da4568bce.
- History report SHA3dc4bdf8dcb5012dcc6075331819c3929a94a2f5373403c050c30b7af87eb234.
- Actual owned resources, recorded processes/direct children/markers, and16 ports are absent. Unknown descendants remain unproved.
- Accepted snapshots and every failed receipt attempt remain preserved. Root capture freeze has ended.
- Staff audit passed32 genuine/70 focused cases; email passed88 focused cases. Audit publication remains revoked; providers remain disabled.
- Unit-title corrections passed146 cases twice. Historical full6169/476 failed supervisor acceptance; collector V5 accepted16 pending cases without bodies/hooks.

## Finance
- Foundation has six proposed collection tables. Historical V4 independent review checked99 pins;114 genuine bodies remain unrun.
- Source-intake, admission, command V2, and read V2 packets remain preserved. Database authority and actual fixture acceptance remain open.
- Collection prototypes passed102 cases; effective ledger/contracts passed20/28 and strict types. Closed intake still rejects; application wiring remains open.
- Independent result reviews found impossible summaries, unchanged digests, and retained-preparation limit defects.
- ResultV7/ContractsV4 passed136 cases and strict13-source types. Report SHA16c5be376f2104d4a2199f3f6bb61606e994093d7f8f2747f52f99fb95d5be15; exact disposition digest rules remain required.
- CorpusV10 retains72 original bodies and adds5 active-guard cases. Its77 bodies remain unrun; original5 corruption requirements remain UNRUN_UNMET.
- ComposedV8 types passed243.515s; focused lint passed167.518s with0 errors/22 warnings. Guards passed for1553 copied files, including SQL.
- Complete47-schema strict types passed4.993s. Owned generation passed13.068s without dotenv, credentials, root config, or SQL execution.
- Complete raw SHA5ae4c5cadb52de07a24b26b52e44a7e408386a9d241128c94023a2a928544ae2 has24 tables,69 indexes,111 FKs and206 statements. Earlier candidates remain preserved.
- Ordered V3 preserves206 exact statements and reverses fully. SHA7324c70ca3f7480fa20eff74d5cb4ecc79c5bdff0c881b5b0dd52228f7f0e4d2.
- Independent single-DDL review passed nine exact table removals, three reverses and44 public DDL matches. Security bytes remain exact.
- Catalog V1 retains169 canonical migrations and72 parts. Both source reviews missed one forward REVOKE dependency.
- Catalog V1/V2 failed part9; V3 failed CASE parsing. V4 failed part52 parameter naming. All failures remain saved.
- V5 passed6 cases:72 parts/21 tables/94 FKs/RLS/closed functions/raw denial/triggers. Report SHA9ebf166d9a9f352cd02d1649f6d8be2de69e2645efd7643bed43acb8eef3481f; unchanged strict25-source evidence was reused explicitly.
- SQL V2 review verifies four repairs,76 pins and44 reverses. Installation passed;25 behavioral cases remain unrun.
- Accounting correction cannot prove returned funds. Original fund identities remain consumed.
- Browser recovery V3 passed25 cases and strict types. Actual two-tab checks proved queued cancellation while another tab retained its lock.
- Reload retained the marker without resending. Exact synthetic fence proof cleared it. Both console error/warning logs were empty.
- Document bridge V2 passed99 cases and strict37-source types. Report SHA4f81662b6ce86f5c603c6fe729a547a995ef8ec9b74f6da76bbf19e5a7d56f8f.
- Failed browser V1 types, V2 queued cancellation, and bridge V1 test types remain saved. Application mounting remains open.
- Download V1 passed95 cases and strict36-source types. Durable document V3 passed50 cases and strict45-source types; behavior remains open.
- Financial recovery V2 passed63 cases and strict36-source types. Independent review confirms marker-only recovery resolves V1's reload deadlock.
- Shared wiring V2 passed24 cases and strict41-source types. Shared contracts passed36 cases and strict37-source types.
- Shared wiring V1 passed23 cases but failed TS2345. V2 narrows only the barrier reader type; the writer contract stays exact.
- Shared server adapter V2 passed64 cases and strict37-source types. Report SHAc56447ec4c69416b58d12561c52f7ac72f4797ff0fc231ad6a8e4aff40d12f19.

## Other unfinished source work
- Onboarding original-authority successor has231 unrun genuine cases and independent source review.
- Reminder V4 has70 unrun genuine cases and38 controls. SQL, catalog, and durable browser recovery remain unverified.
- CSM through owner transfer Y, role repair Z and public schema AA passed composed types120661ms and lint23575ms, with0 errors/24 warnings. All1613 copies passed guards; known processes are absent22:40:13UTC.
- Owned52-schema generation passed15316ms without dotenv, credentials or SQL. Raw147058-byte SHA bc0400aaa5c48ca918dcc046033e006ceac37ab72f7698d784ca6c47a4fa85d3 preserves206 old statements and adds132 reviewed statements.
- Independent AA review verifies16 reverses/41 removals,16 tables/280 columns/77 CHECKs/91 public and38 supplemental FKs. Ordered338-statement candidate fixes17 FK/index gaps with exact reverse. Helper/private-target/full source installation order remains open.
- AB staff-observation detail and AC milestone/plan completion source are frozen outside semantic gates. AC29 SQL/two TS and four unwired cases remain unrun. Other CSM families and mounting remain open.

## Cleanup limits and release blocks
- A reused parent PID selected an unrelated process created earlier. It remains running; prior failed cleanup reports remain saved.
- Browser/bridge/types/document/recovery/generation known-process absence passed. Evidence remains in the dated journal; network capture and unknown descendants remain unverified.
- Braces764 compatibility/197 security/37 consumer checks passed;45 of904 reference cases failed. Audit0 is not clearance.
- Historical broad integration112 files/1101 passes/4 failures remains failed. Current complete application gates remain required.
- Parser Linux isolation, native notices, cancellation, physical termination, and host decision remain open. Runtime stays inactive.
- All four failed catalog fixtures and accepted V5 closed. Each has eight successful empty Docker queries and absent known processes/eight ports.
- Shared V1/V2/contract recorded processes/direct children/markers are absent at19:28:26,19:30:32 and19:37:24UTC.
- Financial44-byte CASE repair and four-token parameter repair passed independent review and actual V5 installation.
- Document schema review records four invalid organizations-to-orgs FK corrections. Three table removals retain exact1020-byte security suffix.
- First81 passed7 actual catalog cases plus strict25-source types. It confirms24 tables/111 FKs and exact five canonical wrapper signatures/ACLs.
- Repaired85 passed7 actual catalog cases. Report SHA9188b208764e5753975c17609162b6af4d6314f81108909ba7bf7f904278d2d4; identical strict25-source evidence was reused explicitly.
- First81 constructor retained a stale unique-table count21 and failed before runtime. Corrected V2 passed the recorded seven catalog cases.
- Shared fixtureV4 passed35 units and strict26/1078-source types. Root214-file review confirms actual-driver tracking and failure-safe private resource capture. Manifest535373bda96cff3a61171dc8586cd33bbc85b17cab3e5f66de4bba102e07feeb.
- Owned databaseV1 failed setup because its filename guard rejected eight canonical names containing hyphens. All captured Docker resources/eight ports/known processes are absent23:00:03UTC.
- Separate filename repair passed3 regression cases; strict current types passed12855ms. V2 reached85-part installation but failed all27 cases with transaction deadlines and unresolved original cancellation. Source guards passed.
- V2 cleanup passed17 exact Docker queries and eight-port/known-process absence23:11:28UTC. Unknown descendants remain unproved. Original38 coverage remains19 source/2 partial/17 unmet. DiagnosticV3 also failed27/27; trace proves unwrapped savepoint queries continue after cancellation. Exact cleanup passed23:32:36UTC. Separate repair is active.
- First81/repaired85 known processes/eight ports/eight Docker queries passed absence19:56:53/20:05:26UTC. Adapter process absence passed20:00:23UTC.
- V8 trigger-bypass cases remain preserved and unexecuted. V9 failed actualTS7053; independently reviewed V10 changes one factory key exactly.
- Six fixture grants, fixed timing probe and captured worker-role deletion remain unapproved. Original HTTP completion does not prove backend completion. Full role baseline needs reviewed worker-role cleanup. V3 recorded processes/direct children/Node markers are absent22:27:31UTC; unknown descendants remain unproved.
- Shared cancellationV5 passed40 pure cases and strict types. Late callback fulfillment still permitted commit, so V5 remains unpromoted. Its corrected UTC process proof passed00:01:33UTC.
- Separate sharedV6 passed45 pure cases3113ms and strict types11902ms with exact input guards. Final callback checks force modeled rollback before commit. Known processes/direct children/markers are absent00:03:16UTC. Actual ownedV5 strict passed12989ms, but27/27 failed after228825ms. Ten failures reject actual Identifier helpers as queries;17 fail2s savepoint deadlines. All tracked timing originals settled. Source repair and separate deadline diagnosis continue.
- OwnedV5 cleanup passed17 exact Docker queries00:14:35UTC for captured projectmmhr-r1-commandapi-ccae3599. Known processes/direct children/markers and eight ports are absent00:15:10UTC. Unknown descendants and hidden cancellation sockets remain unproved. SQL parts, bodies and permissions stayed exact.
- Shared classificationV8 passed57 pure cases3729ms and strict types12485ms. Corrected external process proof passed00:32:17UTC. Failed V7 strict test typing and stale frozen proof remain saved. Unknown descendants remain unproved.
- All17 ownedV5 deadline failures come from aggregate authenticated seed setup exceeding2s; individual statements took6–985ms. No nested begin or backend lock evidence was captured. A private fixed seed capability is authorized for source implementation. Ordinary8s/2s/1s limits and atomic SQL stay exact. Genuine success remains unproved.
- PublicationV9 preserves77 genuine/81 SQL files. Actual V14 helper run failed178 passed/8 failed/186 total after17111ms. Types and lint did not run. Native Promise cancellation was overwritten; four tests also observed registry deletion too early. Known processes/direct children/markers are absent00:42:29UTC; bootstrap supplement also passed. Unknown descendants remain unproved.
- PublicationV10 fixes query controller mutation and exact-original observer tests. Root found the transaction branch still mutates native promises. V11 repair and independent review continue before a189-case helper run. V10/V15 remain unrun. Six grants, timing probe and captured worker-role DROP remain unapproved.
- Publication controlV12 failed before Node because two executable paths formed one command. V13 reached Node but used a doubled stage path before test startup. Both failed attempts remain saved. Current known-process/window/marker absence passed; V13 historical Node PID and unknown descendants remain unproved.
- CSM sourceV2 selects1643 exact additions from446 sources/1800 statements. It records419 functions,244 triggers,33 private tables and7440 edges. Same-author review passed3171 pins; independent review and actual catalog checks remain open. Catalog source checkpoint4b95f0e8907407822f65d8abcacc510d29903951c6cf6c64251327973a2e6447 cannot execute installation. Its builder and assertions remain unfinished.
- All twelve release evidence categories remain blocked. Full delivery remains incomplete.
