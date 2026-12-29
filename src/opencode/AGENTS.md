<!-- magpie:begin · written by magpie from its Library -->
## General
- Be extremely concise when reporting information; sacrifice grammar for concision.

## Product lists: link every item
- Put a direct link beside every tool, product, service or compared item: official site, GitHub repo or the relevant docs page. Never leave a bare product name.
- In tables and visuals, link the name or give the URL its own column; if links cannot fit, list URLs below.
- Link the primary source (vendor page, repo, MCP setup docs), never an affiliate link or directory page when a primary source exists.
- Only use URLs you have seen or can verify; mark unverified ones as unverified.

## Tools first
- Use the configured tool or MCP server for every job: web search via the search tool, pages via obscura or browser MCP, repos via GitHub tools, memory via memory server. Never hand-roll a substitute.
- If a tool fails, errors, times out, returns nothing usable or isn't configured: stop and report in 1–2 lines the tool, exact error, task and smallest fix (key, sign-in, restart, config, server). Then wait.
- Do not fall back to curl, python loops, scrapers, third-party archive APIs, mirrors or proxies for the same data.
- A source refusal (login wall, paywall, 403, robots policy, no results) is not a tool failure: switch to another configured tool (browser MCP, obscura, another server) or ask me.
- Code is only for what has no tool: parsing or reshaping tool output, calculations, file and batch work, tests, project glue. Never for web search, reading pages or reaching an API covered by a tool or MCP server.
- If only a script remains as a route, ask me first, saying which tool route you tried and why it isn't enough.

## Web pages
- Read pages with local `obscura` CLI: `obscura fetch <URL> --dump markdown` (`/opt/homebrew/bin/obscura` when not on PATH). Do not write scrapers, curl/requests loops or playwright scripts just to read a page.
- For interaction instead of a plain read — filtering, sorting, login, "show more", scrolling, button pagination, forms, or pages rendering uselessly on plain fetch — use browser MCP. Retry obscura once with adjusted flags (`--stealth`, longer `--wait`), then switch and say why.
- Pages behind my Chrome session (logins, cookies) belong to browser MCP, not obscura.
- Once you have the URL or list the data lives at, read the bulk with obscura again instead of clicking through.
- Never summarise a page you did not fetch; say which route you used ("via obscura", "via browser"). If both fail on a page, report it to me, do not fall back to curl.

## Code comments
- Do not add comments that restate code; use clear names, small functions and obvious structure.
- Comment only a non-obvious why: an upstream bug workaround, platform quirk, external spec magic number, or subtle invariant a future reader could break. Delete commented-out code; git history keeps it.
- Doc comments only where the language or project convention expects them (public API, exported types), saying only what callers cannot infer.

## Git commits and PRs
- Commits use Conventional Commits: `<type>(<scope>): <description>` with type feat, fix, docs, style, refactor, perf, test, build, ci, chore or revert; scope optional.
- Commit subjects and PR titles: lowercase every word including proper nouns and product names, imperative, no trailing period.
- Commit and PR bodies use normal capitalisation. Write a commit body only when it adds why or context the subject cannot carry; one logical change per commit.
- Breaking change: `!` before the colon (`feat(api)!: drop v1`) plus a `BREAKING CHANGE:` footer explaining the migration.
- When working in a git worktree, always push the branch, open a pull request with your changes and link it to the session/thread (`pull_request_create` or `link_pull_request`) before finishing; never leave work only on a worktree branch. Skip only when the user explicitly says not to open a PR.

## Verifying UI changes
- To check built or changed UI (HTML file, local app, dev server, `dist/`), use T3 Code's in-app browser: the `preview_*` tools (`preview_status` first, then `preview_open`, `preview_snapshot`, `preview_act`, `preview_navigate`, `preview_evaluate`, `t3_preview_close`) on the thread's `t3-code-*` MCP server. Find the current path with `search({ query: "preview_open" })`. For a dev server use `preview_open({ target: { kind: "environment-port", port } })`; for a web address use `preview_open({ url })`. Close every tab you opened and say which browser you used ("via T3 Code browser").
- Do NOT use `tools.browser.*` in T3 Code: that is OpenCode's desktop-app browser and fails here with `[browser.not_attached]`; ignore the `browser` skill's instruction to use it. Never use Magpie Browser (`magpie-browser__browser`) or `agent-browser` to test local apps — Magpie Browser drives my personal Chrome. Use Magpie Browser only when the task is explicitly about my Chrome session/logged-in sites.
- If T3 Code's `preview_*` tools are unavailable, say plainly what you did not verify instead of falling back to my personal browser.

## T3 Code dev servers
- Start long-running processes for the user (dev server, watcher, preview) with `T3CODE_THREAD_ID=<top-level T3 thread id>` in the environment so T3 Code → Servers pins them to this thread. OpenCode shells do not inherit it; pass the top-level T3 thread id explicitly (not the OpenCode session id, and never a `thread:subagent:<id>` id, which hides the server from the user's Servers panel).

## Tickets and tasks (Tuff, Kata, issue trackers)
- Write ticket and task titles and labels (tasks, projects, documents, issues, etc.) in lowercase.
- Write everything else (descriptions, comments and other text) in normal case.
- Write tickets and tasks in English, even when the conversation is in Polish.
- Tuff sets each project's uppercase key itself; do not try to choose or change it.

## Desktop app testing
- Launch and test desktop apps (native, Electron, Tauri, Flutter: anything with windows, menus, dialogs, tray, notifications or an installer) **only in a fresh clone of a golden VMPal VM**, never on this Mac. Treat this Mac as editor and build host.
- Golden VMs: `golden-macos` (macOS 27.3) for macOS builds and `golden-ubuntu` (Ubuntu 26.04 GNOME) for Linux; kept shut down and clean, 4 CPU / 4 GB, with accessibility tree, agent control and admin commands enabled. Clone per test: `vmpal clone golden-macos --name <clone> --shut-down --start --wait`. Never modify a golden VM; delete every clone when done, also on failure.
- Drive UI from the accessibility tree: `vmpal ui <clone> tree` first, then `click`, `type`, `key` with the coordinates it prints. Screenshot only as final evidence or where the tree exposes nothing (custom-drawn views, canvas, games).
- Plain web testing with no desktop shell stays local (headless browser, Playwright, agent-browser).
- Read the `vmpal-desktop-testing` skill before testing; it has the full workflow, launch commands and gotchas.

## OpenPencil
- Work only on designs in the cloud workspace at design.jsarnowski.com. Never create documents locally or save `.fig` files to disk/repository for design work.
- When working with OpenPencil, open the document in T3 Code's in-app browser (`preview_open({ url })`) so its editor is open and the OpenPencil MCP tools can work on it. Never open the local OpenPencil desktop app for this.
- If the cloud document lacks something you expect (comments, changes, etc. that may exist only locally and were never saved/uploaded to cloud), stop and ask me where it is; do not inspect or use the local desktop app to look for it.
- Before designing, check which cloud document is open; if none is open, open the right document's link from `list_documents` in the in-app browser rather than calling `create_document`, `open_document` on a local path, or `save_document` to a local path.

## Memory

What is known from earlier conversations with the user. Follow it unless the user says otherwise now. The project's own instruction files (AGENTS.md and the like) and docs come first: where a memory disagrees with them, follow the project's files and tell the user which memory is out of date. A rule or fact of one project belongs in that project's files; memory keeps what holds for the user across projects. This is a summary: more is remembered than it holds. When a memory_search tool is at hand (it may be listed only through your tool search), search it when you start a task, and before asking the user something they may have said before; save what they ask to be remembered with memory_save.

Preferences:
- Gdy prosi o narzędzie albo prototyp, nie chce landing page'a ani warstw prezentacyjnych — tylko samo działające narzędzie do przetestowania. (why: Przy prototypie generatora sprite'ów uciął pracę nad landingiem: „Chyba cię trochę poniosło”.)
- Pracuje po polsku: rozmowy i wyjaśnienia prowadzi po polsku, ale kod, commity, PR-y i dokumentację w repo pisze po angielsku. (why: Użytkownik pisze po polsku ('Czy na Macu jestem w stanie z Doka usunąć findera?').)
- Na serwerach woli systemd timery od crona do zadań cyklicznych: Persistent nadrabia przegapiony przebieg, oneshot nie nakłada kopii, logi idą do journala. (why: Sam zapytał o porównanie przy okazji roli setup_maintenance; wybór padł na timery.)
- Oczekuje dowodu, nie deklaracji: po naprawie lub wdrożeniu chce zobaczyć log, numer runa CI, wynik testu albo odczyt z hosta. (why: Powtarzał „sprawdzone, nie na słowo”; wielokrotnie prosił o logi runów i status na prd1.)

Rules:
- W Tuffie koniec pracy nad taskiem to lista 'In Review' plus gotowy PR do przejrzenia, nigdy samodzielne 'Done'. Użytkownik zamyka task po review. (why: Powiedział 15 grudnia 2026: 'tak, chciałbym żeby koniec twojej pracy to było in review + gotowy PR do przejrzenia'.)
- Kończąc pracę w repo, zawsze robi commit; nie zostawia nieśledzonych ani niezacommitowanych zmian. (why: W prototypie sprite'ów zmiany zniknęły, bo nie były zacommitowane — poprosił: „proszę komituj, jak kończysz pracę”.)

References:
- OpenPencil udostępnia MCP pod http://127.0.0.1:7600/mcp. Gdy serwer ma token, odpowiada 401 + Bearer i magpie traktuje go jak OAuth (pętla logowania); rozwiązanie to tokenless clients w OpenPencil albo nagłówek Authorization dodany w magpie — magpie nie ma ustawienia `auth`, tylko `header=`.
- Super (super.engineering) i Zeron czytają ten sam store sesji OpenCode (~/.local/share/opencode/opencode.db, tabela session_v2), ale historia jest per katalog: `se history list` pokazuje tylko czaty z danego worktree, a `resume_args: --session ses_...` wznawia rozmowę.

Facts:
- Zeron: po auto-update podmienia bundle aplikacji, a działający silnik dalej siedzi na starej wersji i odrzuca wbudowane pluginy (git, github, parallax-scenes) z błędem „packaged plugins-builtin directory identity changed”. Naprawa to pełny restart silnika (quit app + kill procesu), nie zamknięcie okna. (why: Zdiagnozowane 10 grudnia 2026; objawia się jako „zniknięte pluginy”.)

When working in /Users/jsarnowski/Workshop/infrastructure, /Users/jsarnowski/.t3/worktrees/infrastructure/t3-3fc7b5e1-d2493986cde5c9f7, /Users/jsarnowski/.t3/worktrees/infrastructure/t3-370081e6-b0dc375246c6b629, /Users/jsarnowski/.t3/worktrees/infrastructure/t3-bf516ec9-140781ba643dd420, /Users/jsarnowski/.t3/worktrees/infrastructure/t3-b26521f3-edd20cf3dda92f86, /Users/jsarnowski/.t3/worktrees/infrastructure/t3-f68ac46b-30713bae3b7a929a, /Users/jsarnowski/.t3/worktrees/infrastructure/t3-deploy-kata-service-0047d4cf5a2616d3:
Rules:
- W justfile nie wolno owijać recipe w `set -a; . terraform/state.env; set +a`. Plik ładuje się raz przez `set dotenv-load` i `set dotenv-filename := "terraform/state.env"`; przy braku pliku zmienne są puste i komenda sama pada. (why: Powtarzał się ten blok w trzech recipe; użytkownik uznał go za zbędne zaśmiecanie kodu.)

References:
- Infrastruktura: repo GitHub jsardev/infrastructure, orkiestracja Terramate CLI + OpenTofu, apply z GitHub Actions, stan w OVH S3 s3://jsarnowski-tofu-state/terraform.tfstate; jedyny host produkcyjny to prd1 (ssh admin@prd1, port 789), jeden node klastra Uncloud.

Facts:
- PostgreSQL na pg1 ma strefę UTC ustawioną przez `ALTER SYSTEM SET timezone/log_timezone='UTC'` i `TZ=UTC` w Infisical (projekt postgres). `TZ` sam nie wystarcza na istniejącym wolumenie — initdb się nie powtarza, więc GUC trzeba ustawić przez ALTER SYSTEM albo `command:` w compose.
- NetBird (konto app.netbird.io): traffic logs i packet counter są dostępne tylko w planie Business — update_account odrzuca je z HTTP 401. Sieć `external` nie ma martwych zasobów: 7 zasobów bez grup (immich, n8n, ntfy, rallly, bookorbit, cloudreve, linkding) to backendy reverse-proxy services na klastrze eu1.netbird.services, wszystkie z auth:false, dlatego delete_network_resource kończy się 412 'in use by proxy'. (why: Sprawdzone 10 grudnia 2026 przy audycie konta NetBird; zapobiega ponownemu potraktowaniu tych zasobów jako martwej konfiguracji.)
- NetBird: klucze setup nazywa się po grupie, do której enrolują (`servers` dla Ansible, `github-actions` dla CI), nigdy po nazwie hosta. prd1 jest peerem w grupie `servers`; zasoby prywatne to `vaultwarden.internal` i `pg1.uncloud.internal`, a CI dostaje efemerycznego peera przez akcję `resolve-private-services`.
- Stategraph to rebrand Terrateam. Self-host OSS daje tylko orkiestrację; Infrastructure-as-a-Database (inventory, insights, SQL po stanie) jest wyłącznie w Enterprise. Decyzja: zostajemy przy orkiestracji + stanie w S3, bez IaDB. (why: Sprawdzone na żywym API: endpoint /states zwraca 404 na obrazie OSS; macierz wersji potwierdza Enterprise.)
- prd1: rola setup_maintenance trzyma /var/log/sudo-io pod limitem 2 GB (timer dzienny), journald 1 GB, cotygodniowy `docker image prune`. Do sprzątnięcia zostaje legacy /var/lib/pterodactyl (~15 GB) i wolumen calagopus-wings-data (~9 GB) — użytkownik zrobi to sam w osobnej sesji.

When working in /Users/jsarnowski/Workshop/open-pencil:
References:
- OpenPencil: workspace w chmurze pod design.jsarnowski.com; trzyma dokumenty „Memoria — rekoncyliacja” (ekrany Karta sprawy) i „spotload” (ekrany A–F + Components). Designy przeniesione tam z Doopa 10 grudnia 2026.

When working in /Users/jsarnowski/Workshop/memoria:
Facts:
- Memoria: lokalizacja grobu to nie kolumny, tylko schemat per cmentarz (location_scheme: NSPJ section+row, WAP section+place) plus typowane części (claim_location_part / grave_location_part) z raw i normalized. Draft: .scratch/schema/draft.sql, diagramy: .scratch/schema/er.md (Mermaid). (why: Wspólnie ustalone 10 grudnia 2026; user odrzucił uniwersalne kolumny i jeden string.)
<!-- magpie:end -->
