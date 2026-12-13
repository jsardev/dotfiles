---
name: datalab
description: Answer questions about Datalab (datalab.to) document intelligence — Convert, Extract, Segment, form fields and filling, redaction, pipelines, file storage, Python SDK, CLI, REST API, on-prem, pricing, limits, webhooks — from a full local copy of docs.datalab.to. Use for any Datalab API/SDK question or integration work, so the docs never have to be fetched again.
---

# Datalab

Datalab turns PDFs, images, spreadsheets and scans into markdown, HTML, JSON, chunks
or structured JSON with citations. Managed API at `https://www.datalab.to/api/v1`,
Python SDK `datalab-python-sdk`, CLI, plus an on-prem container.

## Where the docs are

Everything from docs.datalab.to is mirrored locally, offline, at this skill's
`reference/` directory:

- `reference/TREE.md` — every page, one line each with its URL and summary. Start here
  when you do not know which page holds the answer.
- `reference/pages/<path>.md` — the full page, mirroring the site path, e.g.
  `reference/pages/docs/recipes/structured-extraction/api-overview.md`,
  `reference/pages/api-reference/convert-document.md` (includes the OpenAPI spec),
  `reference/pages/platform/billing.md`.
- `reference/all.md` — the same pages concatenated, one `<!-- page: ... -->` marker per
  page. Grep this to find which page mentions a term, then read that page.
- `reference/openapi.json` — the machine-readable API spec.

Never fetch docs.datalab.to for something already in `reference/`. Read the file.

## How to answer

1. `grep -ril "<term>" reference/pages` or grep `reference/all.md` to locate the topic.
2. Read the matching page in full; API pages carry exact request fields, response
   shapes, errors and pricing.
3. Answer from the file and name the page it came from, as a path such as
   `reference/pages/api-reference/convert-document.md`.
4. Only if a page is missing or clearly stale, refresh (`scripts/refresh.sh`, ~10 s,
   rewrites all pages) or read the live page `https://docs.datalab.to/<path>.md` — the
   same markdown the local copy holds, served as text.

`https://docs.datalab.to/.well-known/search?q=<query>` is the site's own search,
useful when you want a relevance-ranked shortlist instead of grep.

## Map of the site

| Path prefix | Holds |
| --- | --- |
| `docs/welcome/` | Quickstart, SDK overview, convert / extract / segment / form fields / form filling / file management / pipelines / CLI |
| `docs/common/` | Limits and rate limiting, supported file types |
| `docs/recipes/` | Task-level guides: conversion, batch processing, structured extraction (balanced mode, saved schemas, long documents), segmentation, forms, redaction, JATS/accessible PDF, upload, pipelines, create document, track changes, compare modes |
| `platform/` | Versioning policy, webhooks, billing, security, error codes, troubleshooting, migration, changelog |
| `api-reference/` | One page per endpoint with its OpenAPI fragment; deprecated `/marker`, `/ocr`, `/table_rec` still documented |
| `docs/on-prem/` | Running the container, on-prem API, usage analytics |

## Invariants worth remembering

- Auth: `X-API-Key` header; key from `https://www.datalab.to/app/keys`.
- Every processing endpoint is async: `POST /api/v1/<endpoint>` returns `request_id`
  and `request_check_url`, then poll `GET` that URL until `status` is `complete`
  (`progress_percent` is advisory, may stall or jump).
- `save_checkpoint=true` on convert keeps parsed state for later `/extract` or
  `/segment` calls without re-parsing.
- Pricing is per page (extract from $2 per 1,000 pages in `fast` mode); the changelog
  and billing pages are the authority, not memory.

## Refresh

```sh
~/.config/opencode/skills/datalab/scripts/refresh.sh
```

It re-downloads `llms.txt`, the OpenAPI spec and all 154 page copies, then rebuilds
`all.md` and `TREE.md`. Run it when an answer must reflect today's docs.
