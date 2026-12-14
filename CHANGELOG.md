# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.1] - Release candidate (not yet published)

### Added

- `adam-mcp setup --client opencode` and `adam-mcp doctor --client opencode` handle
  OpenCode V2 project configuration (`opencode.jsonc`, else `opencode.json`) (#184).
- The server instructions and `adam_get_file` description tell the model about the
  CLI-only `adam-mcp download` command (ADR 0027), so assistants offer it instead
  of saying files cannot be saved. No download tool is registered (#185).

### Security

- Redaction strips userinfo from scheme-relative (`//user:pass@host`) and lenient
  URL forms.
- The `adam://exc` resource returns only allowlisted exercise metadata fields.

## [0.5.0 npm publication] - 2026-11-17

### Added

- `adam_read_page` returns a typed `detail` for ILIAS 10.12 objects (ADR 0062):
  session date, time, location and materials; booking pool items and free slots;
  learning-sequence steps; wiki pages; glossary terms; learning-module chapters;
  HTML-module start file; content-page headings; data-collection rows; mediacast
  items; bibliography entries. `subPage` reads one wiki page, module page or
  bibliography entry. Readers are lab-verified and fall back to page text (#165).
- `adam_list_notes`: your own Private Notes, confirm-gated and read-only (ADR 0063).
- `adam_get_exercise` `detail: true` includes anonymous peer review, given and
  received (ADR 0053 amendment).
- Item groups appear in `adam_list_children` (#165).

### Fixed

- Unscoped `adam_list_calendar` / `adam_list_news` that stop at the 25 s budget
  now finish in the background, so asking again returns the complete listing
  (ADR 0061 amendment).

## [0.4.0 npm publication] - 2026-11-17

### Added

- Sessions, groups, item groups, learning sequences, booking pools, content
  pages, learning modules, wikis, glossaries, data collections, bibliographies
  and mediacasts are typed and cited (`/go/{type}/{id}`) instead of `unknown`;
  groups are walked like folders (#130, #131, ADR 0057).
- Read-only staff views for tutors and course admins: `adam_list_course_members`
  (roster with roles) and `adam_get_exercise_grades` (per-assignment pass/fail
  matrix). Both are confirm-gated, follow only tabs ADAM advertises, and return
  `forbidden` to students. Parsers are lab-verified on ILIAS 10.12 (#128, ADR 0060).
- An unscoped `adam_list_calendar` also reads ADAM’s full Tasks page, so every
  listed task deadline appears, not just the Dashboard block’s first page. An
  unreadable Tasks page marks the calendar partial (#132, ADR 0056).
- `adam_get_exercise` returns one unit per assignment with deadline, requirement,
  submission type and own status, and an optional `view` (ongoing, upcoming,
  past, all) through the overview's advertised routes (#120, #129, ADR 0052).
- `adam_extract_file_text` reads later PDF pages with `startPage` /
  `nextStartPage`, Jupyter notebooks (cell sources) and uploaded HTML files
  (#121, ADR 0047).
- `adam_list_calendar` includes exercise deadlines and the Dashboard Tasks and
  Calendar blocks as `source: "calendar"` (#119, #132, ADR 0051).
- Course News blocks are read, dated and keyed by ADAM news id (#118).
- Forum threads carry post and unread counts and latest-post time; posts carry
  their time (#125).
- File listings carry extension, size and change time per row (#122).
- Read-only `svy` and `poll` types and repository-root category cards (#124,
  ADR 0049).
- Approved selected Web Link reads resolve up to eight validated ADAM redirect
  routes without fetching external destinations. Queries, fragments and unknown
  path schemas are omitted; ADAM source URLs retain exact launch routes (#84).

### Fixed

- Unscoped `adam_list_calendar` / `adam_list_news` no longer time out in MCP
  clients: the full walk drops from about 118 s to 38 s by skipping idle waits,
  and the read budget is 25 s, so 30-second client limits get an answer; a repeat
  call continues from cached pages (ADR 0061). Found in the release-candidate walkthroughs.
- Mail headers no longer carry ILIAS's responsive column labels (`Subject:`,
  `Sender:`), dates parse, and `hasAttachments` is no longer always true.
- News and listing text decode HTML entities, including double-escaped `&amp;amp;`.
- A course page's copy of an exercise deadline merges into that deadline in the calendar.
- A time-budget abort no longer signs the background session out: cancelling
  a navigation never closes the holder's last tab (#118, #126, ADR 0045).
- Breadcrumbs run root to parent without duplicates (#122, #126).
- `adam-mcp status` always prints JSON; no false `signing-in` right after
  login; abandoned locks fail fast with recovery guidance (#123, ADR 0046).
- Typed getters fail when an explicit type disagrees with the object (#124).
- Search walks courses and folders only: 7–16 s per course instead of
  30–120 s (#126, ADR 0048).
- Calendar no longer reports file upload times as events (#119).
- Genuinely empty folders list as empty instead of failing (#86, ADR 0050).
- Files over the extract cap suggest `adam-mcp download` (#121).
- Stdio EOF releases provider connections without stopping the separately owned
  session holder; shutdown waits for in-flight SDK initialization (ADR 0044).
- Cross-process Chrome lifecycle ownership, generation-owned handoffs and
  fail-closed recovery prevent competing launches and foreign cleanup (#98).
- Transfer cancellation bounds credential/fetch/read waits and prevents late
  authenticated requests while allowing active file writes to settle (#96).
- Credential-bearing URL references are rejected and URL userinfo is redacted.
  Resource errors use safe envelopes; forum summaries exclude post bodies.
- Owned handoff seeds are cleaned across synchronous startup failures without
  removing pre-existing or foreign handoffs (ADR 0043).
- Browser folder reads attempt one validated same-folder Content/Inhalt tab and
  provide actionable diagnostics if inventory remains unresolved; blank content
  is not treated as empty or denied access (ADR 0030, #86).
- Listing evidence handles textless wrappers and delayed same-origin frames;
  incomplete discovery distinguishes unknown listings from unreadable pages.
- Installation/download guidance reflects published 0.3.0; original binary saves
  have exact-byte and SHA-256 regression coverage (#85). Existing Web Link URL
  behavior and conservative selected destination metadata are regression-tested (#84).

## [0.3.0 npm publication] - 2026-10-21

Public availability and artifact identity were verified on 11 November 2026.
See the [publication record](docs/audit/2026-10-21-v0.3.0-release-readiness.md),
which preserves the original workflow's propagation-time verification failure.

### Added

- Selected-file CLI download with explicit confirmation, an
  existing destination outside Git, streaming 256 MiB/120-second limits, SHA-256,
  safe filenames, collision preservation and temporary-file cleanup (ADR 0027).
- Synthetic discovery benchmark for cold/large trees, scoped concurrent reads,
  partial coverage and extraction queue pressure: `npm run benchmark:discovery`.

### Changed

- Course-scoped search/news/calendar share complete walks and in-flight work,
  preserving scope/session isolation, refresh and independent cancellation (ADR 0028).
- PDF parsing admits at most eight waiting tasks and 32 MiB of waiting input,
  with a 30-second queue deadline and retryable overload errors.
- Extraction and CLI saving share the credential-pinned streaming transfer loop;
  extraction retains its 8 MiB limit. MCP adds no tools and still returns no bytes.

## [0.2.0 npm publication] - 2026-10-21

First npm publication, built from `09ebda4896ba612afc1e9a7f1a65e55871dff0d4`.
This follows the September repository release below. The published artifact has
independent agent review, exact-commit CI, installed-client evidence and immutable
source directions; see the [publication record](docs/audit/2026-10-21-npm-publication.md).

### Changed

- Packaged source directions identify the exact public source archive, commit and rebuild commands; release evidence verifies the same source identity
- Updated the MCP SDK to 2.3.1 and its Apache-2.0 notice after newly published HTTP security advisories; this project ships local stdio only
- Rebuilt the narrated overview with an eight-scene study workflow, realistic synthetic examples, a new visual design and synchronized captions; replaced legacy Inspector narration and captions
- Added a manually triggered npm OIDC publication workflow, gated by six-platform verification, an explicit enable switch, approved version, main branch and release environment; artifact checks reject changed bytes and source mismatches
- Release preparation produces a review tarball, SHA-256 checksum and source/package evidence; the manual release-candidate workflow requires six-platform verification before artifact upload
- Demo narration and rebuilt exports describe available results and disclose sharing returned text with the chosen model provider
- Public documentation uses neutral demo names, explains synthetic demo content, and distinguishes generated client configuration from verified client walkthroughs
- Minimum Node.js version is 22; CI targets Node 22 and 24 on Windows, macOS, and Linux
- npm publication runs the complete release checks; packed-package verification requires license/readme/CLI files and matching MCP Registry ownership and versions
- Added MCP Registry metadata and a release guide covering npm ownership, provenance, package review, client verification, and post-publication checks

- Guided packaged setup previews or installs one client configuration with a backup and explicit sign-in/course verification; passive `doctor` checks installation and connection prerequisites (ADR 0025)
- Generated client entries use absolute Node paths; Codex timeout covers the maximum interactive login budget
- Session status explains disconnected/unverified profiles, explicit logout and sign-in windows; login emits safe progress stages
- Search/calendar/news support enrolled-course scope and explicit refresh; browser listings carry immutable snapshot timestamps and partial coverage reasons
- Tool errors include structured, redacted recovery actions alongside existing error text; confirmation prompts explain sharing the selected object's text with the connected model

- Concurrent reads share navigation, catalog parsing and enrolled walks while retaining independent cancellation/progress; abandoned work is stopped and not cached (ADR 0024)
- Cross-course reads have a two-minute elapsed budget; browser waiting is capped at 32 operations and 30 seconds, with cancelled entries removed immediately
- News cutoff queries exclude undated items; the change-summary prompt no longer claims a file inventory diff
- `npm run release:check` verifies a fresh tarball installation with both legacy and modern MCP stdio; `npm run benchmark:reads` measures synthetic cached reads

- Repeated opens of the same typed page are reused until `login()` or `close()`. Unknown landings are not cached (ADR 0018)
- Tool argument rejects (missing or false `confirm`, a bad cursor, a non-ADAM URL) are tool results with `isError: true`. This SDK does not emit JSON-RPC `-32602` for those rejects
- The ChatGPT desktop app, Codex CLI, and the Codex IDE extension are documented as local stdio hosts (`~/.codex/config.toml`)
- **Breaking:** runtime default is live browser. `ADAM_PROVIDER=fixture` fail-closes; in-process tests still use `createFixtureProvider()`. `--browser` is a no-op alias (ADR 0017)
- **Breaking:** `adam://exc/{refId}` resource is metadata only (deadline/status/title/url — no `instructionText`); use `adam_get_exercise` with `confirm:true` for instruction bodies
- Tool `refId` accepts `adam://{type}/{id}` and pinned `https://adam.unibas.ch/go/{type}/{id}` (digits still work); titles and non-ADAM URLs are rejected
- In-process fixture startup no longer loads Playwright; `adam-provider-browser` is dynamic-import only

### Fixed

- Forum thread reads discard source navigation links and construct the pinned view route from validated IDs before opening a page
- Approval integration checks exercise registered handlers across both protocol paths, including denied, cancelled and unanswered approval requests
- Scoped discovery respects an honestly empty dashboard even if parsed course links leak; diagnostics reject a regular file used as the Chrome profile directory
- Mocked holder-start races prime the real runner identity before short timers and settle all queued starts before cleanup, preventing Windows CI cleanup races without weakening runtime PID checks

- CLI startup recognizes symlinked install paths (including macOS temporary directories); cancellation waits for tab cleanup and detaches cancelled progress delivery

- Forum bodies must match both the requested forum and thread identity; wrong/unidentified thread landings fail closed
- Empty News labels no longer turn existing file/blog rows into announcements; distinct headlines on one course URL remain distinct
- Known non-PDF formats no longer match `pdf` / `.pdf`, and whitespace search/invalid ISO filter arguments are rejected at the tool boundary
- Self-process identity is reused after a real OS lookup; foreign PID identities and liveness checks remain fresh, reducing mocked-holder test overhead without weakening PID-reuse protection

- Absent course refs are `not_found`. A resolved object of another known type stays `unsupported_type`. A landing on a different typed ref stays `stale_id` (ADR 0018)
- News items and `ilias.php` children cite `https://adam.unibas.ch/go/{type}/{id}` when the href or, for news, the open page parses to a known type. Untyped refs stay `unknown` (ADR 0018)
- `ADAM_PROVIDER=fixture` stderr includes `provider_unavailable` and `retryable=false`
- A dead session holder resumes headless Chrome on the existing profile when the dashboard is still signed in; a login page stays `unauthorized` (ADR 0017)
- `adam_session_status` / `adam-mcp status` report `holderPid` for a live bound session holder; stale/dead/unbound records stay null (ADR 0009)
- `adam_search` for `pdf` / `PDF` / `.pdf` returns enrolled `type=file` hits (title/extension/mime; not only crs/fold page text)
- After `confirm:true`, `adam_extract_file_text` never returns silent empty text; empty/whitespace or cap-window-empty extracts fail closed with a reason (ADR 0014)
- Live `adam_get_forum` / `adam://frm` thread summaries parse from ILIAS forum HTML when present; missing HTML stays honest-empty; `threadId` posts fail closed instead of inventing bodies (ADR 0012)
- Enrolled walk memo clears on `login()` / `close()`; mid-walk `forbidden` / `stale_id` / `unauthorized` abort and are not memoized (ADR 0015 / 0016)
- `adam_get_course` reports `listingState` and truncation (`truncated` / `totalChildrenHint`) instead of a silent child cap (ADR 0015)
- Upstream HTTP and `page.goto` status map to typed ADAM errors (`unauthorized`, `forbidden`, `not_found`, retryable `provider_unavailable`) (ADR 0016)
- `resources/read` failures reuse the tool `fail()` recovery line (`code: message (retryable=…)`) for `forbidden` / `stale_id` / `unauthorized` / `provider_unavailable`
- Bare `ILIASSESSID=…` is redacted (not only `Cookie:`-prefixed forms)

### Security

- Browser mode refuses `ADAM_ALLOW_TEST_ORIGIN=1`; test origins stay fixture-only (in-process tests)

## [0.2.0] - 2026-09-16

### Added

- Phase B read-only forum: `adam_get_forum` + `adam://frm/{refId}` (ADR 0012); post bodies require `confirm:true`
- ADR 0010 protocol correctness: strict digits-only cursor (`InvalidParams`), resource `not_found` → `ResourceNotFoundError`, structured-output validation against advertised schemas, server `instructions`
- ADR 0011 bounds/cancellation: `MAX_PAGE_CHARS` + `PageContent.truncated`, cooperative `AbortSignal` on all providers (cancelled walks never memoized), `retryable=false` for unknown bugs, password/api_key/matriculation redaction + URL-aware `deepRedact`
- Bounded live re-verify guide (`docs/live-reverify.md`) for the post-population ADAM pass; no premature type expansion (`sess/htlm/wiki/grp` still gated on live sighting)

### Changed

- Trust surface: ConfirmGate on `adam_get_exercise`; all ADAM `resources/read` payloads use UntrustedContent + deepRedact; permanent oversize/soap/html failures are `retryable: false`; client type hint on `adam_get_forum` fail-closed; docs confirm lists aligned (page + extract + forum threadId + exercise); live B-frm demoted to meta-only until HTML parse (#37)
- Session holder lifecycle P0s / ADR 0009 amend: re-login stops and awaits the prior holder; stop waits for PID/CDP; liveness bound to process identity (#38)

### Fixed

- `adam_get_file` preserves listing title on download abort (ADR 0013, #40)

## [0.1.0] - 2026-09-07

### Added

- Soft backlog A2-news-browser: browser `listNews` `onProgress` during live page walk (fixture parity)
- Phase A-thin AT6: harden `adam_list_calendar` provenance (page-inferred stays page; unlabeled≠exc; dedup exc>calendar>page)
- Phase A-thin AT5: harden `adam_get_exercise` (exc fail-closed; no invented deadlines; labeled synthetic 100021)
- Phase A-thin AT4: `adam_list_news` reliability (enrolled news-on/off; provenance; since; progress)
- Phase A-thin AT3: enrolled-tree `adam_search` ranking (title before body; catalog-only isolation)
- Phase A-thin AT1/AT2: cross-course deadline aggregation via `adam_list_calendar` (source/confidence/provenance)
- CI status badge on the README
- Expanded [CONTRIBUTING.md](CONTRIBUTING.md) (CoC, fixture-first PRs, setup, issue routing, review rules)
- Feature request issue template for Uni Basel ADAM workflows
- Local stdio MCP server for University of Basel ADAM (community project)
- Fixture catalog provider and optional Chrome `--browser` session path
- Tools: course/folder/page/file/search/calendar/news/exercise/session surfaces, plus prompts (`what_changed`, `prepare_my_week`, `study_this`)
- Setup docs and host snippets (Cursor, Claude Desktop, VS Code, Windsurf, Claude Code)
- CI matrix: Ubuntu / Windows / macOS × Node 20 / 22 (test, typecheck, build, audit)
- SECURITY.md, CODE_OF_CONDUCT.md, CONTRIBUTING.md, GPL-3.0-or-later + NOTICE

### Security

- Read-only tool surface; object type `tst` denied
- No PDF bytes sent to the model; download cancel covered in tests
- HTTPS host allowlist pinned to `https://adam.unibas.ch`
