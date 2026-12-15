<!-- magpie:begin · written by magpie from its Library -->
## General

- When reporting information to me, be extremely concise and sacrifice grammar for the sake of concision.

## Product lists: link every item

- Whenever I ask for tools, products, services or a comparison, put a direct link on every one — official site, GitHub repo, or the docs page that matters — right next to the name. A bare product name I have to search for is not an answer.
- Tables and visuals included: make the name a link, or give the URL its own column. If the visual cannot carry links, list the URLs directly under it.
- Link the source I would actually open: vendor page, repo, or MCP setup docs. No affiliate links, and no directory page when the primary source exists.
- Only use URLs you have seen or can verify. If one is unverified, say so instead of inventing a plausible address.

## Tools first: a broken tool is an incident, not an invitation to improvise

- Every job that has a tool or an MCP server for it goes through that tool. Web search through the search tool, a page through obscura or the browser MCP, a repo through the GitHub tools, memory through the memory server. Never hand-roll a substitute for something a tool already covers.
- When a tool fails — errors out, times out, returns nothing usable, or is not configured at all — stop there and tell me. Do not fall back to curl, a python loop, a scraper, a third-party archive API, a mirror or a proxy to get the same data by other means.
- Report it in one or two lines: which tool, the exact error it gave, what you were trying to do, and the smallest fix that would make it work (key, sign-in, restart, config, server). Then wait for my call.
- Say it plainly, e.g. "web_search is broken — ddgs returns 'Web search unavailable' — fix the provider/key and I will retry." A silent workaround is worse than a blocker: it hides a broken tool and gives me results I cannot trust.
- Do not call a tool broken when the tool worked and the source refused. A login wall, a paywall, one site's 403, a robots policy or "no results for this query" is a reason to switch to another configured tool (browser MCP, obscura, another server) or to ask me — not an outage, and never a reason to write my own client.
- Code is for what has no tool: parsing or reshaping data a tool already returned, calculations, file and batch work, tests, glue inside a project. It is never the way to search the web, read pages or reach an API that a configured tool or MCP server covers.
- If after all that a script looks like the only route left, ask me first and say which tool route you tried and why it is not enough.

## Web pages: Obscura to read, browser MCP to interact

- Any task that needs a web page: read it with the local `obscura` CLI (`obscura fetch <URL> --dump markdown`; `/opt/homebrew/bin/obscura` when it is not on PATH). Do not write your own scraper, curl/requests loop or playwright script just to read a page.
- When the task needs interaction instead of a plain read — filtering, sorting, login, "show more", scrolling, button pagination, forms, or a page that renders uselessly for a plain fetch — use the browser MCP. Give obscura one retry with adjusted flags (`--stealth`, longer `--wait`) first, then switch and say why.
- Pages behind my Chrome session (logins, cookies) belong to the browser MCP, not obscura.
- Once you have the URL or list the data lives at, read the bulk with obscura again instead of clicking through the rest.
- Never summarise a page you did not actually fetch, and say which route you used ("via obscura", "via browser"). If obscura and the browser both fail on a page, that is a report to me, not a cue for curl.

## Code comments: only what the code cannot say itself

- Do not add comments. Write code that explains itself: names that say what a thing is, small functions, obvious structure. A comment that restates the next line ("increment the counter", "loop over the items", "return the result") is noise — delete it.
- Comment only when the code genuinely cannot explain itself: a non-obvious why, a workaround for an upstream bug or a platform quirk, a magic number from an external spec, a subtle invariant a future reader would break. If the code already reads like a clear sentence, it needs no comment.
- Doc comments only where the language or project convention expects them (public API, exported types), and then say what a caller cannot infer — not what the body does line by line.
- Delete commented-out code instead of keeping it behind a comment; version history already holds it.

## Git commits: Conventional Commits, always

- Any commit any agent makes, in any repo, uses Conventional Commits: `<type>(<scope>): <description>`, with type one of feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert. Scope optional.
- The whole subject line is lowercase — every word, proper nouns and product names included. Imperative, no trailing period. The body is written normally, with normal capitalisation.
- PR titles are fully lowercase too, every word, no trailing period. PR bodies are written normally, with normal capitalisation.
- Breaking change: add `!` before the colon (`feat(api)!: drop v1`) and a `BREAKING CHANGE:` footer explaining the migration.
- Write the body only when it adds why or context the subject cannot carry. One logical change per commit.

## Verifying your own work: T3 Code browser first, Magpie Browser as fallback

- When you build or change UI (an HTML file, a local app, a dev server, `dist/`) and want to check the result — click, test filters, scroll, take a screenshot — use the T3 Code in-app browser (`tools.browser.*`: `tabs.open({ url })` or `tabs.open({ path })`, `snapshot`, `click`, `fill`, `select`, `check`, `press`, `evaluate`, `screenshot`, `tabs.close`). Load the `browser` skill before the first call. It shows beside the conversation and never touches the user's Chrome.
- Use Magpie Browser (`magpie-browser__browser`) only when the T3 Code browser is unavailable (`[browser.not_attached]`, tool missing, desktop app not open) or when the task is explicitly about the user's Chrome session (logins, cookies).
- If the T3 Code browser is unavailable and you fall back to Magpie Browser, close every tab you opened. If neither browser works, say plainly what you did not verify.
- Close the tabs you opened (`tabs.close` / `tab_close`) and say which browser you used ("via T3 Code browser", "via Magpie Browser").

## Kaneo (MCP): titles and labels lowercase, project keys uppercase, the rest normal case

- When you work with Kaneo through its MCP server, write titles and labels (tasks, projects, etc.) in lowercase.
- When creating a Kaneo project, set its `slug` (the key used in ticket ids like `PHN-12`) to an uppercase abbreviation that is a meaningful mix of letters from the project name (e.g. `pinghorn` -> `PHN`), never mechanically the first 3 letters and never the full name.
- Write everything else (descriptions, comments, and other text) in normal case.

## Memory

What is known from earlier conversations with the user. Follow it unless the user says otherwise now. The project's own instruction files (AGENTS.md and the like) and docs come first: where a memory disagrees with them, follow the project's files and tell the user which memory is out of date. A rule or fact of one project belongs in that project's files; memory keeps what holds for the user across projects. This is a summary: more is remembered than it holds. When a memory_search tool is at hand (it may be listed only through your tool search), search it when you start a task, and before asking the user something they may have said before; save what they ask to be remembered with memory_save.

About the user:
- Pracuje po polsku: rozmowy i wyjaśnienia prowadzi po polsku, ale kod, commity, PR-y i dokumentację w repo pisze po angielsku. (why: Stała praktyka widoczna we wszystkich rozmowach z 9-10 grudnia 2026.)

Preferences:
- Oczekuje dowodu, nie deklaracji: po naprawie lub wdrożeniu chce zobaczyć log, numer runa CI, wynik testu albo odczyt z hosta. (why: Powtarzał „sprawdzone, nie na słowo”; wielokrotnie prosił o logi runów i status na prd1.)
- Gdy prosi o narzędzie albo prototyp, nie chce landing page'a ani warstw prezentacyjnych — tylko samo działające narzędzie do przetestowania. (why: Przy prototypie generatora sprite'ów uciął pracę nad landingiem: „Chyba cię trochę poniosło”.)
- Na serwerach woli systemd timery od crona do zadań cyklicznych: Persistent nadrabia przegapiony przebieg, oneshot nie nakłada kopii, logi idą do journala. (why: Sam zapytał o porównanie przy okazji roli setup_maintenance; wybór padł na timery.)

Rules:
- Kończąc pracę w repo, zawsze robi commit; nie zostawia nieśledzonych ani niezacommitowanych zmian. (why: W prototypie sprite'ów zmiany zniknęły, bo nie były zacommitowane — poprosił: „proszę komituj, jak kończysz pracę”.)

References:
- OpenPencil udostępnia MCP pod http://127.0.0.1:7600/mcp. Gdy serwer ma token, odpowiada 401 + Bearer i magpie traktuje go jak OAuth (pętla logowania); rozwiązanie to tokenless clients w OpenPencil albo nagłówek Authorization dodany w magpie — magpie nie ma ustawienia `auth`, tylko `header=`.
- Super (super.engineering) i Zeron czytają ten sam store sesji OpenCode (~/.local/share/opencode/opencode.db, tabela session_v2), ale historia jest per katalog: `se history list` pokazuje tylko czaty z danego worktree, a `resume_args: --session ses_...` wznawia rozmowę.

Facts:
- Zeron: po auto-update podmienia bundle aplikacji, a działający silnik dalej siedzi na starej wersji i odrzuca wbudowane pluginy (git, github, parallax-scenes) z błędem „packaged plugins-builtin directory identity changed”. Naprawa to pełny restart silnika (quit app + kill procesu), nie zamknięcie okna. (why: Zdiagnozowane 10 grudnia 2026; objawia się jako „zniknięte pluginy”.)

When working in /Users/jsarnowski/Workshop/infrastructure:
Rules:
- W justfile nie wolno owijać recipe w `set -a; . terraform/state.env; set +a`. Plik ładuje się raz przez `set dotenv-load` i `set dotenv-filename := "terraform/state.env"`; przy braku pliku zmienne są puste i komenda sama pada. (why: Powtarzał się ten blok w trzech recipe; użytkownik uznał go za zbędne zaśmiecanie kodu.)

References:
- Infrastruktura: repo GitHub jsardev/infrastructure, orkiestracja Terramate CLI + OpenTofu, apply z GitHub Actions, stan w OVH S3 s3://jsarnowski-tofu-state/terraform.tfstate; jedyny host produkcyjny to prd1 (ssh admin@prd1, port 789), jeden node klastra Uncloud.

Facts:
- NetBird (konto app.netbird.io): traffic logs i packet counter są dostępne tylko w planie Business — update_account odrzuca je z HTTP 401. Sieć `external` nie ma martwych zasobów: 7 zasobów bez grup (immich, n8n, ntfy, rallly, bookorbit, cloudreve, linkding) to backendy reverse-proxy services na klastrze eu1.netbird.services, wszystkie z auth:false, dlatego delete_network_resource kończy się 412 'in use by proxy'. (why: Sprawdzone 10 grudnia 2026 przy audycie konta NetBird; zapobiega ponownemu potraktowaniu tych zasobów jako martwej konfiguracji.)
- NetBird: klucze setup nazywa się po grupie, do której enrolują (`servers` dla Ansible, `github-actions` dla CI), nigdy po nazwie hosta. prd1 jest peerem w grupie `servers`; zasoby prywatne to `vaultwarden.internal` i `pg1.uncloud.internal`, a CI dostaje efemerycznego peera przez akcję `resolve-private-services`.
- Stategraph to rebrand Terrateam. Self-host OSS daje tylko orkiestrację; Infrastructure-as-a-Database (inventory, insights, SQL po stanie) jest wyłącznie w Enterprise. Decyzja: zostajemy przy orkiestracji + stanie w S3, bez IaDB. (why: Sprawdzone na żywym API: endpoint /states zwraca 404 na obrazie OSS; macierz wersji potwierdza Enterprise.)
- PostgreSQL na pg1 ma strefę UTC ustawioną przez `ALTER SYSTEM SET timezone/log_timezone='UTC'` i `TZ=UTC` w Infisical (projekt postgres). `TZ` sam nie wystarcza na istniejącym wolumenie — initdb się nie powtarza, więc GUC trzeba ustawić przez ALTER SYSTEM albo `command:` w compose.
- prd1: rola setup_maintenance trzyma /var/log/sudo-io pod limitem 2 GB (timer dzienny), journald 1 GB, cotygodniowy `docker image prune`. Do sprzątnięcia zostaje legacy /var/lib/pterodactyl (~15 GB) i wolumen calagopus-wings-data (~9 GB) — użytkownik zrobi to sam w osobnej sesji.

When working in /Users/jsarnowski/Workshop/open-pencil:
References:
- OpenPencil: workspace w chmurze pod design.jsarnowski.com; trzyma dokumenty „Memoria — rekoncyliacja” (ekrany Karta sprawy) i „spotload” (ekrany A–F + Components). Designy przeniesione tam z Doopa 10 grudnia 2026.

When working in /Users/jsarnowski/Workshop/memoria:
Facts:
- Memoria: lokalizacja grobu to nie kolumny, tylko schemat per cmentarz (location_scheme: NSPJ section+row, WAP section+place) plus typowane części (claim_location_part / grave_location_part) z raw i normalized. Draft: .scratch/schema/draft.sql, diagramy: .scratch/schema/er.md (Mermaid). (why: Wspólnie ustalone 10 grudnia 2026; user odrzucił uniwersalne kolumny i jeden string.)

When working in /Users/jsarnowski/.zeron/worktrees/pixelsmith/quiet-summit:
Facts:
- Pixelsmith (prototyp generatora sprite'ów): Bun + ElysiaJS, generacja przez OpenRouter, wynik ma być prawdziwym pixel artem — dominanta bloku natywnej siatki, twarda paleta, bez subpikseli i miękkich cieni. Dropdown tylko modele z natywną alfą; Nano Banana nie ma alphy i wymagałby chroma key. (why: User odrzucił pierwszy wynik: „to nie jest pixel art, tam są subpiksele”.)
<!-- magpie:end -->
