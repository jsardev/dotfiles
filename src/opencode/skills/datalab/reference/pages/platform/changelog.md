
# Changelog

> Changes to the Datalab API, web app and Python SDK, and releases of our open-source models and libraries.

**December 9, 2026**

* **Breaking:** the on-prem Helm chart 3.0.0 runs the single-binary app by default and converts Office documents with the same renderer as the hosted API. To keep the previous app, set `app.runtime: v1` together with its image repository and tag. To keep LibreOffice, set `OFFICE_PDF_BACKEND: libreoffice`.
* You no longer choose a parsing mode for `POST /api/v1/extract`: each request gets one automatically. The `mode` parameter is ignored, so existing calls keep working. Python SDK **0.17.1** deprecates `ExtractOptions.mode` and `datalab extract --mode` to match. To control parsing yourself, run Convert, then Extract with its `checkpoint_id`. See [Balanced and Accurate Extraction Modes](https://docs.datalab.to/docs/recipes/structured-extraction/balanced-mode.md) and the [SDK changelog](https://github.com/datalab-to/sdk/blob/master/CHANGELOG.md).
* Extraction offers the same three modes everywhere: Fast, Balanced and Accurate. Turbo is gone from the Playground and Pricing Calculator, and API calls that still send `extraction_mode="turbo"` run as `fast`. See [Pricing](https://www.datalab.to/pricing).
* Charts and figures get sharper descriptions in parse results in every mode, and documents with many figures finish faster. No change needed.
* The app opens on the Dashboard again, with getting-started steps, your usage over the last 7 days and your credits.
* Clearer errors: reusing an expired `checkpoint_id` tells you it expired and how to get a new one (checkpoints last 24 hours from the first upload), and a body the endpoint can't read, such as a file sent where JSON is expected, returns **HTTP 422** with the problem instead of a 500.
* Page rate limits now hold for bursts of simultaneous requests, as they already did for requests sent one at a time.
* **omni\_parse\_bench 1.11.2**: scores since 1.10.0 are not comparable with earlier releases, and 1.11 changes math and equation scores, so regrade saved predictions before you compare. The 1.10 series adds a `figure` test family and PaddleOCR-VL-1.8 and Granite Docling 2B adapters. See the [release](https://github.com/datalab-to/omni_parse_bench/releases/tag/v1.11.2).
* **omni\_extract\_bench 1.5.2** adds `claude-code` and `codex` adapters and phrase-level citations for the `datalab` adapter, and scores about 30% faster with the same results. See the [release](https://github.com/datalab-to/omni_extract_bench/releases/tag/v1.5.2).
* **surya 0.24.1** fixes garbled accented characters on the MLX backend with transformers 5.18 or later. Install `mlx-vlm==0.7.10 "transformers<5.18"`. See the [release](https://github.com/datalab-to/surya/releases/tag/v0.24.1).
* **marker 2.2.1** installs lighter: it no longer depends on `torch` or `streamlit`. It requires surya-ocr 0.24 and indra-ocr 1.2.0. See the [release](https://github.com/datalab-to/marker/releases/tag/v2.2.1).

**December 7, 2026**

* **Unified structured extraction response across modes and regions:** `POST /api/v1/extract` now returns extracted values and `<field>_citations` consistently across `fast`, `balanced`, and `accurate` in both US and EU regions.
* Background confidence scoring for `fast` mode is retired. New requests no longer emit `<field>_score` keys; `extraction_score_average` and `extraction_scoring_status` stay on the response as deprecated `null` fields for backwards compatibility, and historical scored runs continue returning their saved scores.
* EU-resident and fallback `balanced` and `accurate` runs now omit `<field>_meta` verification siblings so their response shape matches US agentic extraction.

**December 4, 2026**

* **Agentic extraction** now powers the `balanced` and `accurate` modes of `POST /api/v1/extract`, at one flat, all-in price per page for each mode: parsing is included, with no compute or output-field surcharges. See [Pricing](https://www.datalab.to/pricing) and [Balanced and Accurate Extraction Modes](https://docs.datalab.to/docs/recipes/structured-extraction/balanced-mode.md).
* Its parsing is faster: `fast` by default (an explicit `mode="accurate"` is clamped to `fast`), and `lite` on eligible 1–4 page `balanced` requests. Responses return the extracted values and per-field `_citations`, without `_meta` verification objects.
* EU-resident requests stay on the previous multi-pass extraction pipeline, which still returns `_meta`.
* Python SDK **0.17.0** adds `user_agent_suffix` to name your integration in the User-Agent of every request, and `to_dict()` on result types for a JSON-safe copy; `to_dict(exclude_base64=True)` leaves out images and other base64 data. A failed upload now cleans up the file record it created, or reports it as `undeleted_file_id`. See the [SDK changelog](https://github.com/datalab-to/sdk/blob/master/CHANGELOG.md).

**December 3, 2026**

* **Lumen Parse Flash**, our new OCR model, now powers fast mode in the API and playground (`mode="fast"`). It is more accurate, faster and far more consistent from run to run than the model it replaces, and costs less with data sharing. No code changes are needed. See the [announcement](https://www.datalab.to/blog/introducing-lumen-parse-flash).
* Python SDK **0.16.0** adds `submit_convert()`, `submit_extract()` and the other `submit_*` methods, which return a request ID without waiting, and `check_status()`, which checks once whether a request is done. Use them when a scheduler or job queue waits between checks. Errors now have `retryable`, and a request that fails before it completes raises `DatalabProcessingError`, a subclass of `DatalabAPIError`. See the [SDK changelog](https://github.com/datalab-to/sdk/blob/master/CHANGELOG.md).
* The Datalab community moved to Slack. Join at [datalab.to/community](https://www.datalab.to/community).
* Converting a `datalab://` file whose upload is no longer stored now returns **HTTP 410** asking you to upload it again, instead of a server error.

**December 2, 2026**

* When a PDF can't be read, the error now names the cause you can fix: the PDF is password-protected, the file is empty or incomplete, or the upload sent a multipart form body instead of the file. Other failures still say "Could not parse PDF".

**December 1, 2026**

* **Breaking:** the Workflows API (`/api/v1/workflows`) is removed, and Python SDK **0.15.0** removes the workflow methods and CLI commands, which already returned 404. Use [Pipelines](https://docs.datalab.to/docs/recipes/pipelines/pipeline-overview.md); see [Workflows → Pipelines](https://docs.datalab.to/platform/migration.md).
* Python SDK **0.15.0** also warns on the custom processor management methods, whose routes passed their sunset date; run processors with `run_agent()`. `save_output()` keeps every dot in the name you pass. See the [SDK changelog](https://github.com/datalab-to/sdk/blob/master/CHANGELOG.md).
* JATS runs of the Document Agent report each check with a plain label, its status and severity, a one-sentence outcome, and the element IDs and pages it applies to. See [JATS and accessible PDF](https://docs.datalab.to/docs/recipes/document-agent/jats-and-accessible-pdf.md).

**November 27, 2026**

* **omni\_parse\_bench 1.9.0** grades numbers exactly, reads equations as printed and matches stacked table cells correctly. Scores are not comparable with 1.8.0. See the [release](https://github.com/datalab-to/omni_parse_bench/releases/tag/v1.9.0).

**November 25, 2026**

* Saved extraction schemas and pipeline extract steps are now checked like inline schemas. A schema that fails returns **HTTP 400** naming the schema and version, instead of failing during processing. See [saved schemas](https://docs.datalab.to/docs/recipes/structured-extraction/saved-schemas.md).
* With EU data residency, the standalone OCR endpoint (`/api/v1/ocr`) returns **HTTP 403**, and S3 output writeback, comparisons and request thumbnails are not available, because they run in the US. See [migration notes](https://docs.datalab.to/platform/migration.md).

**November 24, 2026**

* **Breaking:** the `datalab` CLI in Python SDK **0.14.0** saves results to `./output/` unless you pass `--output_dir` (use `--output_dir .` for the old location), mirrors input folders in its output, and exits with status 1 when any file fails. A key saved by `datalab login` is sent only to the host it was saved for. See the [SDK changelog](https://github.com/datalab-to/sdk/blob/master/CHANGELOG.md).
* Python SDK **0.14.0** also fixes the sync client under Python 3.14 and `-W error::DeprecationWarning`, and every CLI command now uses the key saved by `datalab login`. See [CLI](https://docs.datalab.to/docs/welcome/sdk/cli.md).
* **Indra OCR 1.2.0** turns on math recognition by default and improves table structure, handwriting and reading order. The free commercial-use threshold for the model weights is now \$5M in revenue or funding. See the [release](https://github.com/datalab-to/indra/releases/tag/v1.2.0) and the [announcement](https://www.datalab.to/blog/indra-ocr-1-2).

**November 23, 2026**

* Python SDK **0.13.0** adds `get_result()` to fetch the result of a request that was already submitted. Errors raised after the API accepts a request carry `request_id` and `check_url`, so you can resume instead of submitting again. Timeouts are now `DatalabPollingTimeoutError` or `DatalabTransferTimeoutError`, both subclasses of `DatalabTimeoutError`. See the [SDK changelog](https://github.com/datalab-to/sdk/blob/master/CHANGELOG.md).
* **omni\_parse\_bench 1.8.0** reports formatting as an auxiliary score beside the headline score. See the [release](https://github.com/datalab-to/omni_parse_bench/releases/tag/v1.8.0).

**November 20, 2026**

* A result poll for a cached request now reports `total_cost` 0. It could briefly show the list price, although cached requests were never charged.
* Fixed in the web app: Support links open an email to support instead of a missing page; a document on a request page keeps the file name you sent; confirming domain auto-join no longer fails for a team that already sent requests; Forge keeps settings you edit while a pipeline loads; and the schema editor keeps nested required properties.

**November 19, 2026**

* Python SDK **0.12.0** returns the request ID, page count, quality score, runtime and cost on results streamed with `stream_response_to`, and retries a stream that drops. See the [SDK changelog](https://github.com/datalab-to/sdk/blob/master/CHANGELOG.md).
* A declined plan upgrade now says why and what to do, for example verify a Link card, complete 3D Secure or update an expired card. An upgrade can be retried at once after a payment-processor error.

**November 18, 2026**

* New accounts get a one-time free credit at signup instead of a monthly usage allowance, larger with a work email, and the same again when you add a card. When the credit runs out, accounts with a card continue on pay-as-you-go, and accounts without one get **HTTP 402** with the error code `credits_exhausted`. See [Billing](https://docs.datalab.to/platform/billing.md#free-credit).
* The new **Launch** plan includes its price in monthly usage, at the same per-page rates. See the [pricing page](https://www.datalab.to/pricing).
* Accounts created before this change keep their monthly usage allowance through November 30, 2026. Accounts with a card keep it until the end of a billing cycle that started before then.
* Launch and Team are available as annual plans. The year's included usage is one pool you can use in any month. A DPA is available on annual Launch, Team, and Enterprise, and a BAA on Team and Enterprise. See [Annual plans](https://docs.datalab.to/platform/billing.md#annual-plans).
* Failed webhook deliveries are now retried up to 4 times, about 30 seconds, 30 seconds, 2 minutes, and 10 minutes apart, so a short outage at your endpoint no longer uses up every attempt. Datalab waits up to 10 seconds for each response. See [webhook reliability notes](https://docs.datalab.to/platform/webhooks.md).
* Python SDK **0.11.0** renames Evals to Comparisons (open beta): use `create_comparison()`, `get_comparison()` and `datalab compare`. The Eval names still work and warn. See [Comparisons](https://docs.datalab.to/docs/recipes/compare/sdk.md).

**November 13, 2026**

* Python SDK **0.10.0** adds Evals (open beta), which run 2 to 4 variants of a pipeline on the same files and compare the results, with `create_eval()` and `datalab eval`. SDK 0.11.0 renamed them to Comparisons.

**November 10, 2026**

* Python SDK **0.9.2** adds `ExtractOptions(citation_granularity="phrase")` (open beta): each citation gives the exact words of the value, their offset and a box on the page. See [extraction](https://docs.datalab.to/docs/welcome/sdk/extraction.md).

**November 6, 2026**

* Python SDK **0.9.1** polls every 0.3 seconds for the first 8 seconds of a request, so most single-page results arrive sooner. The polling budget is unchanged.

**November 5, 2026**

* Python SDK **0.9.0** adds `redact()` and `get_redaction_presets()` (open beta), and `upload_files(..., max_concurrency=5)` to bound parallel uploads. `run_pipeline()` stops polling when an execution ends as `needs_review`. See [redaction](https://docs.datalab.to/docs/recipes/redaction/redaction-api-overview.md) and the [SDK changelog](https://github.com/datalab-to/sdk/blob/master/CHANGELOG.md).

**November 4, 2026**

* Webhooks are now sent from two fixed IP addresses, `136.79.174.126` and `34.162.167.143`. If your endpoint restricts inbound traffic, allow both. See [webhook source IP addresses](https://docs.datalab.to/platform/webhooks.md#source-ip-addresses).

**October 29, 2026**

* Python SDK **0.8.0** adds optional `on_progress` callbacks for sync and async processing helpers and pipeline polling, including streamed results. Result models expose `progress_percent`. Callbacks use existing polls without additional API requests; see [polling progress](https://docs.datalab.to/docs/welcome/api.md#progress-percentages).

* Hosted API polling responses can now include an estimated overall `progress_percent`, and the playground shows progress bars. The field is optional, may pause, and reaches 100 only when a successful result is ready. See [polling progress](https://docs.datalab.to/docs/welcome/api.md#progress-percentages).

**October 28, 2026**

* Python SDK **0.7.0** adds `datalab login` and `datalab logout`. Approve login in your browser and enter the emailed code to save an API key locally; clients use the saved key when no explicit key or environment variable is set. See [SDK setup](https://docs.datalab.to/docs/welcome/sdk.md).
* Python SDK **0.7.1** fixes device-login requests being rejected before reaching the login API.

**October 27, 2026**

* **Chandra 2.6** improves parsing accuracy, speed, and reliability in `fast`, `balanced`, and `accurate` modes, with no integration changes required. See the [release announcement](https://www.datalab.to/blog/chandra-2-6).
* Published-agent execution is documented as open beta, with Python SDK and CLI support and migration guidance for existing custom processors. The API may change.
* Python SDK **0.6.0** adds form-field detection, result deletion, regional processing options across more operations, additional conversion options, and CLI commands for form filling and field detection. Signed result URLs are now downloaded correctly, and API errors retain their messages.
* **SDK upgrade requirements:** Python 3.11 or later is required. `ExtractOptions.mode` now defaults to `None`, allowing the API to choose the parse mode from `extraction_mode`; set `mode="fast"` to retain the previous behavior. Workflow methods are deprecated; use pipelines. `run_custom_processor()` is deprecated; use the open-beta `run_agent()` method.
* Forge restores recent runs after a reload, shows clearer failure messages with a Retry action, and ignores late polling responses after cancellation. Past requests now offer **Open in Forge** to copy their configuration into a new run.

**October 23, 2026**

* Improved document-boundary segmentation for scanned and digital documents, including long packets. For custom splitting rules, use `granularity="block"` with a `prompt` in `segmentation_schema`. Results include segment names, page lists, and confidence scores. See [document segmentation](https://docs.datalab.to/docs/recipes/document-segmentation/auto-segmentation.md).

**October 22, 2026**

* **Lite mode** is available in the API and public playground. Set `mode="lite"` for lower-cost parsing with text, tables, headings, reading order, and block bounding boxes. Lite does not extract figures; use the other modes for complex tables and difficult scans. See the [Lite mode announcement](https://www.datalab.to/blog/lite-mode).
* DOCX Track Changes output now includes page placement and layout blocks with bounding boxes, making it easier to locate changes in the source document. If layout conversion fails, estimated page placement remains available.
* Requests made after a free account exhausts its allowance now return **HTTP 402 Payment Required** with a clear message, rather than a generic processing error.

**October 21, 2026**

* Standalone Segment results in the playground now include source-page previews.
* Improved word bounding boxes by fitting oversized boxes to their text region instead of discarding them.

**October 20, 2026**

* Conversion output now preserves page headers and footers as `PageHeader` and `PageFooter` blocks in `json` and `chunks`. They remain omitted from `markdown` and `html` by default; use `keep_pageheader_in_output` and `keep_pagefooter_in_output` in `additional_config` to include them. Structured extraction reads header and footer content regardless of those output settings.

**October 19, 2026**

* New `POST /api/v1/form-fields` endpoint detects form fields and their locations in PDFs and images, helping you inspect a form before filling it. Python SDK and CLI support followed in version 0.6.0.
* Improved `balanced` and `accurate` extraction for schema fields that require calculations, such as counts, sums, averages, unit conversions, or applying rules from the document.

**October 15, 2026**

* **Chandra 2.5** introduces consistent structured figure descriptions, faster parsing, fewer repeated-text loops, and better handling of rotated pages in `fast`, `balanced`, and `accurate` modes. See the [release announcement](https://www.datalab.to/blog/chandra-2-5).

**October 12, 2026**

* **API default change:** `/api/v1/convert` and the `/marker` endpoints now default to `mode="balanced"` when `mode` is omitted. Send `mode="fast"` explicitly to retain the previous mode. Requests that already specify a mode are unaffected.
* Cancelled self-serve subscriptions now fall back to the card-free Free plan.

**October 8, 2026**

* Spreadsheet extraction billing now counts **700 non-empty cells as one page**, rounded up per sheet, instead of 200 cells per page.

**October 7, 2026**

* New `exact_transcription` option asks conversion to preserve text as printed, including typos, capitalization, punctuation, abbreviations, and number or date formats, instead of correcting or normalizing it.

**October 6, 2026**

* Extraction results now expose `extraction_scoring_status` to distinguish complete, partial, and failed confidence scoring. Incomplete scoring no longer produces a misleading overall average confidence score.
* Request IDs can now be copied directly from Usage activity.

**October 4, 2026**

* Structured extraction now reads spreadsheet cells directly instead of extracting from a rendered printout, preserving access to spreadsheet content that may be clipped or split by print layout.

**October 2, 2026**

* Math now renders correctly in playground HTML output views.
* Fixed monthly allowances not being applied to subscriptions using flexible billing.

**September 22, 2026**

* New `DELETE /api/v1/results/{request_id}` endpoint lets you remove stored processing results on demand after downloading them. Deleting a result leaves usage and billing records intact; subsequent retrieval reports the result as expired.

**September 9, 2026**

* Hosted parsing updated to **Chandra 2.4**.
* Usage charges now retain sub-cent precision instead of rounding each request up to a whole cent, avoiding excess rounding charges on small requests.

**September 4, 2026**

* On-premises Helm chart updated to **v1.2.0** with refreshed container images.

**September 3, 2026**

* In-app playground renamed from "Forge Playground" to **Forge** (`/app/playground`). The publicly accessible signed-out playground at `/playground` is now called **Public Playground**. Route URLs are unchanged.

**September 2, 2026**

* New `surya-us` on-premises container type — a lightweight Chandra-compatible container powered by the chandra-small-0.6 RL model (\~1.5 B parameters, \~3 GB bf16 weights), for customers with model-origin or supply-chain requirements. Contact [support@datalab.to](mailto:support@datalab.to) to request access.
* Improved parse accuracy in `accurate` and `balanced` modes: PDF-derived verifiers are now enabled by default (text recall, substitution detection, column-shift, charset, and vector-control checks), with automatic re-parse on detected failures. Complex layouts and PDFs with embedded text layers will see higher-fidelity output.

**September 1, 2026**

* Track Changes is now available in the Playground — upload a DOCX, PDF, or image file to preview tracked changes extraction results directly in the UI.

**August 31, 2026**

* The Track Changes API (`/api/v1/track-changes`) now accepts **PDFs, images, and other document formats** in addition to DOCX. Non-DOCX files are rendered and read by a vision model that tags insertions, deletions, and margin comments inline; scanned documents are supported. These tags carry no author or timestamp attributes, which remain DOCX-only. DOCX files continue to use exact pandoc-based change extraction. Billed as conversion plus a per-page fee; see [Pricing](https://www.datalab.to/pricing). SDK: `client.track_changes("contract.pdf")`. See [Track Changes](https://docs.datalab.to/docs/recipes/extract-redlines-and-comments/track-changes-from-word-documents.md).
* The `/api/v1/custom-processor` run endpoint and `/api/v1/custom_processors` management endpoints are deprecated in favor of the new `/api/v1/agent` endpoint. Custom processors (`cp_xxx` IDs) remain usable via the new endpoint using the `processor=cp_xxx` parameter. The deprecated endpoints will stop accepting requests on **October 31, 2026**.

**August 30, 2026**

* Structured extraction **accurate** mode costs less, and so does its checkpoint rate. See [Pricing](https://www.datalab.to/pricing). Accurate mode delivers improved recall on complex, high-row-count documents and uses a stronger model for hard extraction cases.

**July 17, 2026**

* On-premises container v1.5.1 — stability improvements fixing processing durability issues where jobs could be silently lost under concurrent load.
* **Bounding box billing change:** `table_cell_bboxes` and `list_item_bboxes` extras no longer automatically enable or bill for `word_bboxes`. Word-level bounding box spans are now only emitted and billed when `word_bboxes=True` is explicitly set on the request. If your pipeline relied on structural bbox extras to implicitly produce word spans, add `word_bboxes=True` to your request.

**July 16, 2026**

* Webhook delivery attempt history is now visible in the Usage tab — click any request to see per-delivery timestamps, HTTP status codes, and response details for each configured webhook endpoint.

**July 15, 2026**

* Two-factor authentication (TOTP) is now available for all accounts. Enable it from the new [Security page](https://www.datalab.to/app/security) in the dashboard; backup recovery codes are generated at enrollment time.
* Team admins on Team plans can now require two-factor authentication for all team members. Members who haven't enrolled are redirected to set up 2FA before accessing the app. Enable this from your team's Settings page.

**July 10, 2026**

* Chandra 2.2 is now live on the cloud API — improved parsing accuracy and stability in `balanced` and `accurate` modes across all document types.

**July 9, 2026**

* On-premises containers are now available as ARM64 builds for customers running ARM-based infrastructure. Contact [support@datalab.to](mailto:support@datalab.to) to request an ARM64 image.

**July 8, 2026**

* New `chandra-us` on-premises container type — a Chandra-compatible container using Gemma-4 26B weights, for customers with model-origin or supply-chain requirements. Serves the same API as the standard `chandra` container.

**June 26, 2026**

* Improved output quality in `accurate` mode, pipeline now produces better results on pages with complex layouts or detection failures.

**June 25, 2026**

* On-premises container v1.5.0: New `exclude_block_types` parameter on `/api/v1/convert` (Chandra-mode containers) — pass a comma-separated list of block type names (e.g., `Footnote,PageFooter`) to remove those blocks from the parse output across all output formats (markdown, html, json, chunks). Invalid block type names return HTTP 400.
* Forge pipeline builder now exposes `add_block_ids` and `disable_image_extraction` as configurable settings in the Convert step — bake these options into a saved pipeline version instead of relying on per-request overrides.

**June 24, 2026**

* **Breaking change for `word_bboxes` users:** The `metadata.words` JSON array is no longer emitted in API responses. Per-word bounding boxes are now exclusively available as inline `<span data-bbox="..." data-confidence="...">` elements in HTML output. If you were reading word bboxes from `page_info[id].metadata.words`, update your code to parse them from the HTML spans instead.

**June 22, 2026**

* API keys that reached their 30-day spend cap now return HTTP 402 with a clear spend-limit message instead of a misleading "Invalid API key" 401 error. If you were catching 401 errors to detect spend-cap exhaustion, update to catch 402.
* Checkboxes and radio buttons detected in documents now render as `☒` (checked) or `☐` (unchecked) in markdown output instead of being silently dropped.

**June 18, 2026**

* Free tier and pay-as-you-go pricing launched — new accounts receive a monthly usage allowance, larger on a work email, with no credit card required. Add a card to upgrade to pay-as-you-go and be billed only for pages you process, with no subscription or minimum commitment. See the [pricing page](https://www.datalab.to/pricing) for per-processor rates.

**June 16, 2026**

* Word-level bounding boxes (`word_bboxes`), table cell/row/column bboxes (`table_cell_bboxes` extra), and list item bboxes (`list_item_bboxes` extra) are now available to all teams — no longer require allowlist access. `table_cell_bboxes` and `list_item_bboxes` are billed per page (see [Pricing](https://www.datalab.to/pricing)) and automatically enable `word_bboxes`. HTML output carries `data-bbox` and `data-confidence` attributes on the annotated elements; `table_row_bboxes` is deprecated and replaced by `table_cell_bboxes`.
* Maximum input image dimensions increased by 1.5× (from 4,800×7,800 px to 7,200×11,700 px), reducing rejections for large-format scans and high-resolution page images.

**June 15, 2026**

* Custom Processors are now generally available to all authenticated teams — no allowlist required. Create, iterate, and run processors from the [dashboard](https://www.datalab.to/app/processors) or via `POST /api/v1/custom-processor` (SDK: `client.run_custom_processor()`).

**June 12, 2026**

* On-premises container adds structured extraction via `POST /api/v1/extract`. Supports `fast` and `turbo` extraction modes. Requires the Chandra model with the Lift model enabled; `balanced` mode is not available on-prem.

**June 4, 2026**

* Structured extraction now offers two modes via the `extraction_mode` parameter on `/api/v1/extract`: **fast** (lowest latency) and **balanced** (higher accuracy with per-field verification, reasoning, and citations). `balanced` is the default. See [Balanced Extraction Mode](https://docs.datalab.to/docs/recipes/structured-extraction/balanced-mode.md).
* Teams that made an extraction request in the 30 days before June 4, 2026 keep **fast** as their default extraction mode; all other teams (and new teams) default to **balanced**. Set `extraction_mode` explicitly on any request to override the default.

**May 22, 2026**

* `processing_location` is now supported in the direct file upload API — include `"processing_location": "eu"` in the `POST /api/v1/files/upload` request body to store uploaded files in EU infrastructure before passing the reference to inference endpoints.

**May 21, 2026**

* New `processing_location` parameter on all inference API endpoints (`/api/v1/convert`, `/api/v1/extract`, `/api/v1/segment`, `/api/v1/fill`, `/api/v1/track-changes`, and pipeline runs) — pass `"eu"` to route processing and result storage to EU infrastructure for data residency requirements. When using `processing_location`, send the file via `file_url` or a pre-uploaded `datalab://` reference; multipart form uploads are not supported with this parameter. EU-region processing carries a regional pricing premium.
* Helm chart is now available for deploying the on-prem inference container on Kubernetes clusters.

**April 9, 2026**

* Custom processor creation in Forge is now a guided 3-step wizard (Describe → Documents → Review) with a chat-driven builder that helps you articulate what your processor should do before generating it.

**April 8, 2026**

* Form filling is now a first-class pipeline step type in Forge — build standalone fill pipelines with `PipelineProcessor(type="fill", settings={"field_data": {...}})` to apply versioning and execution tracking to your form-filling workflows.
* Forge pipeline workspace now shows extraction confidence scores inline as each pipeline step completes.
* Playground block annotations — give feedback on individual parsed blocks directly in the document view.

**April 6, 2026**

* Spreadsheets now support the `page_range` parameter — use 0-based sheet indices (e.g., `"0,2"`) to process only specific sheets from a workbook.
* Forge is now the primary hub for creating and editing pipelines. Build processor chains visually, configure per-processor settings, and deploy versioned pipelines directly from the UI.
* Pipeline versioning UI — create, browse, and restore versions from within Forge. Discard draft changes to revert to any published version.
* Per-processor execution status tracking in Forge — watch each processor (convert, extract, segment) complete in real-time as a pipeline runs.
* New pipeline draft/discard API — `POST /api/v1/pipelines/{pipeline_id}/discard` (SDK: `client.discard_pipeline_draft()`) discards unsaved edits and reverts the pipeline to any published version.
* `POST /api/v1/custom-pipeline` is deprecated — use `POST /api/v1/pipelines/{pipeline_id}/run` instead.
* Workflows API (`/api/v1/workflows`) is deprecated. We recommend using [Pipelines](https://docs.datalab.to/docs/recipes/pipelines/pipeline-overview.md) for all new integrations and migrating any existing ones.

**April 2, 2026**

* Saved Schemas are now available to all users. Create and manage reusable extraction schemas from the [dashboard](https://www.datalab.to/app/schemas), then pass `schema_id` to `POST /api/v1/extract` instead of an inline `page_schema`. Use `schema_version` to pin extractions to a specific schema version.
* Forge Evals now supports extraction comparison — select saved schemas in the compare flow to run and score extractions side-by-side across document collections. Scores display inline in the eval grid.

**April 1, 2026**

* Playground now shows real-time scoring-in-progress indicators while extraction confidence scores are being computed asynchronously.
* Improved parse quality scoring accuracy with an upgraded underlying model.

**March 31, 2026**

* Saved Schemas — create and manage reusable extraction schemas via `POST /api/v1/extraction_schemas`. Pass `schema_id` to `POST /api/v1/extract` instead of inline `page_schema` to reference a saved schema. Schemas support versioning; use `schema_version` to pin to a specific version.

**March 26, 2026**

* Extraction confidence scoring released in beta — pass `include_scores=true` to `POST /api/v1/extract` to receive per-field `_score` values alongside citations, or score asynchronously via the new `POST /api/v1/extract/score` endpoint. Scoring is free. [Learn more](https://docs.datalab.to/docs/recipes/structured-extraction/confidence-scoring).
* New usage threshold alerts — set daily page-count thresholds in the dashboard to receive email notifications when your API usage approaches or exceeds them.

**March 23, 2026**

* New pipeline templates in Forge — browse and run example pipeline configurations directly in PipelineWorkspace to see results without any setup.

**March 20, 2026**

* Custom Pipelines now support a `classify` modification type — use LLM structured output to classify pages into categories and route subsequent processing steps based on classification results.

**March 16, 2026**

* Per-page concurrency limit enforcement is now active. API results will return `success: false` with an error message if your team exceeds 5,000 pages in flight simultaneously. See [API Limits](https://docs.datalab.to/docs/common/limits.md) for details.

**January 25, 2026**

* New Create Document API (`POST /api/v1/create-document`) — generate DOCX files from markdown with native Word track changes. Supports insertions (`<ins>`), deletions (`<del>`), and comments (`<comment>`) that appear as reviewable changes in Microsoft Word. SDK: `client.create_document()`.

**January 24, 2026**

* Custom Pipelines beta launch — create reusable AI-powered document processing pipelines and execute them via the API (`POST /api/v1/custom-pipeline`). SDK: `client.run_custom_pipeline()`.

**January 22, 2026**

* Chandra 1.5 release with improved table extraction, chemistry support, diagram rendering, and latency improvements. New `new_block_types` extra enables detection of chemistry structures, handwriting, and signatures.

**December 19, 2025**

* Forge Evals now supports comparing against external providers — evaluate Datalab's parsing against other open source models (OlmoOCR, RolmoOCR, DotsOCR, DeepSeekOCR) and third-party services (upon request).

**December 17, 2025**

* Form Filling API launch — automatically fill PDF and image forms with structured data. Supports native PDF form fields and visual/scanned forms.

**December 10, 2025**

* Forge Evals launch — evaluate and compare parsing configurations across your documents to find optimal settings.

**December 5, 2025**

* Improved tracked changes extraction from Word documents with better performance and accuracy.

**December 4, 2025**

* Spreadsheet parsing support — parse Excel (.xlsx, .xls) and other spreadsheet formats with the Convert API.

**December 3, 2025**

* Better multi-page section hierarchy detection in OCR.

**December 2, 2025**

* Chandra speed improvements — faster document processing with optimized inference.

**December 1, 2025**

* Chandra 1.1 release with improved accuracy and performance.

**November 18, 2025**

* Enhanced password security: minimum password length increased to 12 characters and validation against 100K common/compromised passwords list per NIST SP 800-63B standards.
* Improved section header hierarchy detection in accurate mode.

**October 23, 2025**

* Workflows beta launch! You can now use the API and SDK to compose various steps like parse, extract, segment, and conditional logic to create document processing workflows that are reusable.

**October 22, 2025**

* New model launch! Our SOTA model, Chandra, is now publicly-available, open-source, and accessible via our API (when using modes `balanced` and `accurate`).

**October 20, 2025**

* During the global AWS outage we put mitigations in place to work around issues our upstream providers were experiencing. With these mitigations, despite ongoing upstream outages, we restored API service to our customers.

**October 10, 2025**

* If parses are taking over 10 seconds in the playground, users will receive an option to receive an email notification when it is complete.
* Fixes and improvements to long-document processing in the playground.
* Fixes to how request statuses are updated (from e.g. "processing" --> "complete"), so they update properly and on-time.

**October 8, 2025**

* v1.0.7 of our container released with stability improvements for very long-running containers (self-serve and enterprise customers only).

**October 6, 2025**

* Users can now click on "View in Playground" on API requests in the Usage tab to view how their document was parsed, segmented, or extracted. This feature is enabled as long as users have the correct data retention settings.

**October 3, 2025**

* v1.0.5 of our container released with settings to significantly reduce log output, useful for highly-scaled workloads.
*

**September 25, 2025**

* Improvements to Segment/Extract UX in the playground.
* Fixes and improvements to segmentation results.

**September 18, 2025**

* High Accuracy Mode launch -- API users can select `mode: "accurate"` for our highest accuracy document processing, trading off latency and cost (both higher).
* Public playground launch -- unauthenticated users can access to the same playground experience as subscribers (with limitations) at [https://www.datalab.to/playground](https://www.datalab.to/playground)

**September 16, 2025**

* New playground launch -- we now offer a significantly-improved playground where users can inspect how their documents are parsed or view document segmentation/structured extraction results.
* Segmentation V1 launch -- API users can segment documents automatically or with a schema.

**September 5, 2025**

* v1.0.2 of our container released supporting both self-serve and enterprise customers with improved functionality and stability.
* Added `marker_lite` support to our container to measure OCR-likelihood.

**September 1, 2025**

* Users can view showcased static examples in the Datalab playground.
* RTF file format support added to the API.

**August 27, 2025**

* Launched our self-serve on-prem container, purchaseable via Stripe checkout -- no sales or contracting process required.
* Added support for our `/ocr` endpoint in the conatiner in addition to `/marker`.

**August 20, 2025**

* Users can generate schemas automatically based on document content in the playground.
* Improvements to structured extraction quality and latency.

**August 15, 2025**

* Users can view citation highlights from structured extraction requests in the  playground.
* If parse quality scores are available, they will now be returned in the `/marker` response.

**August 5, 2025**

* Launch a new OCR model with improved math performance.
* Improve marker quality in cases where there are inline equations or other text that needs OCR.

**July 25, 2025**

* Improve speed of LLM mode and when outputting multiple output formats.

**July 20, 2025**

* Launch a visual editor for structured extraction that lets you edit schemas and visualize results.

**July 15, 2025**

* Add a visual editor for marker prompts that lets you see how the document was changed, test across documents, and save prompts.

**July 1, 2025**

* Structured extraction beta - pass `page_schema` to the `marker` endpoint to extract structured data from documents. The schema should be a pydantic schema generated with `.model_dump_json_schema()`, or another JSON schema format.
* Support the new `chunks` output format for marker, which is a simplified list of blocks with their full html, ideal for chunking/RAG.
* Marker endpoint is now promptable - pass `block_correction_prompt` to the marker endpoint to correct the output of marker with your custom logic.
* We support additional configuration parameters for marker via the `additional_config` parameter. This is a JSON object where the keys are the configuration options and the values are the values for those options. You can see the exact options in the API schema.

**June 26, 2025**

* Support multiple output formats for one doc by passing them as comma-separated values in `output_format` for marker.
* Complete redesign of the dashboard, with a new look and feel. This will also make it easier for us improve functionality in the future.

**June 18, 2025**

* Improve the playground to make it more functional (easier to test options)
* Significantly improve styling in the playground
* Add a public version of the playground to make marker easier to test

**June 3, 2025**

* Initial launch of playground, for testing marker parsing configurations

**May 27, 2025**

* New OCR model which benchmarks better overall, handles inline math, gives detailed character bboxes.
* Add `format_lines` flag to marker to add inline math and formatting to lines. (this will automatically OCR lines that need it, also)

**March 26, 2025**

* Add support for multiple file formats - spreadsheets, epub, html, in addition to existing document, image, pdf, and presentation formats.
* Improve inline math and formatting when passing `use_llm`.
* `use_llm` (the high accuracy mode) now costs the same as regular inference.

**January 30, 2025**

Marker:

* Integrate a new table recognition model, which handles rowspans and colspans better. This is a significant improvement on the old model.
* Improve the `--use_llm` option to merge tables across pages, OCR handwriting, OCR forms, and generally have much higher quality than before.
* Integrate a new LaTeX OCR model that is significantly more accurate.
* Add links and references to the markdown - the references include internal links.

General:

* Speed up inference time.
* Remove the line detection endpoint - it had low usage.
* Improve the `table_rec` endpoint - it now takes the `--use_llm` flag, and should run much faster.

**January 3, 2025**

* Add the `use_llm` option to the marker API - this uses an LLM to make conversion much more accurate for tables, forms, inline math, and complex pages. It's a beta feature, and will currently double the cost per request.
* Added other options to the marker endpoint.
  * Use `disable_image_extraction` to disable image extraction for marker.
  * Use `strip_existing_ocr` to strip all existing OCR text and re-OCR (if it was added by something like tesseract)
* Better automatic heuristics for when to OCR with marker.
* Better text extraction and layout detection for marker.
* Speed up the marker and OCR endpoints by \~30%.

**December 4, 2024**

* Uploaded files can now be up to 200MB in size.
* Improved speed by optimizing file handling on the backend.

**December 3, 2024**

* New signups now get free credits
* Additional bugfixes to improve markdown output quality

**December 2, 2024**

* We sped up file operations internally, which should result in a decent API speed boost
* We now handle blockquotes and nested lists with the marker endpoint

**November 27, 2024**

* Marker is now at v1, with a lot of improvements - it's 4x faster than a month ago, and quality is much higher across all document types
* The layout model has been upgraded to a new version, with more potential prediction types

**October 31, 2024**

* More API speedups, on the order of 15-20% for marker.
* Bump concurrency/rate limits to 200.
* Improve stability of service under load.
* If you cancel, you will now retain your credits until the end of the month.
* Visual improvements on the marketing site.

**October 28, 2024**

* Significant API speedups, on the order of 40% faster.

**October 25, 24**

* Flatten form fields into pdf when extracting tables and markdown
* Fix page separators, they now appear at the start of every page, and include a page number

**October 23, 24**

* Speed up marker, layout, and detection by 20-30%
* Fix various bugs that cause edge case errors in conversion
* Increase concurrent request limit to 100

**October 21, 24**

* Significantly improve marker output quality
  * Include header levels like h1, h2, etc.
  * Parse tables very accurately
  * Improve block type detection and markdown quality
  * Fix many output bugs
* Add in new table recognition model at the /table\_rec endpoint
  * This will detect and convert tables into a given format
* Improve OCR, layout, text detection quality
* Fix memory leaks and improve performance
* Fix bugs with pagination and marker

**August 19, 2024**

* Add in new OCR model with better accuracy across the board
* Language is now optional for marker and OCR model
* Increase max page count and max pixel width

**July 20, 2024**

* Drop prices for marker and surya inference.

**July 12, 2024**

* Significant speedup for marker and surya text detection/layout. 10-15% faster.

**July 10, 2024**

* Increase concurrent request limit to 50.

**July 6, 2024**

* Major infrastructure stability improvements.

**July 3, 2024**

* Added response caching for up to 1 hour. If you send the same document to the same endpoint, with the same options, within that time, you'll get a cache hit and won't be billed again.

**July 2, 2024**

* Improved parsing for Powerpoint presentations and Word documents.
* Add status page and changelog.

**June 26, 2024**

* Increase concurrency limits for all users

**June 25, 2024**

* Return page count from all endpoints
* Users can now disable marker image extraction
* Webhooks are now supported instead of polling. Webhooks will ping a given URL when inference is complete.

**June 21, 2024**

* Initial support for Microsoft Word and Microsoft Powerpoint documents (docx/doc/pptx/ppt).

**June 18, 2024**

* Enable paginating marker output.

**May 31, 2024**

* Initial launch of marker and surya APIs.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
