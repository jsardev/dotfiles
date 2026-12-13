
# Balanced and Accurate Extraction Modes

> Agentic structured extraction with per-field citations and flat all-in pricing.

Balanced and accurate modes run Datalab's agentic extraction pipeline for higher accuracy on complex documents, tables, charts, and multi-page reasoning. Both modes use flat all-in per-page pricing (parsing included, no usage-based surcharges) and return extracted values with per-field `_citations`.

> [!NOTE]
>
> **EU residency:** Agentic extraction is not yet available for EU-resident requests (`processing_location="eu"` or EU teams). EU requests continue using the previous multi-pass extraction pipeline ($15 / 1K `balanced` or $20 / 1K `accurate` base rate plus parsing and usage-based charges, `accurate` default parsing) and return the same values-and-citations response shape without `_meta` fields.

**Before you begin**, make sure you have:

1. A [Datalab account](https://www.datalab.to/auth/sign_up) with an [API key](https://www.datalab.to/app/keys)
2. Python 3.11+ installed
3. The Datalab SDK: `pip install datalab-python-sdk`
4. Your `DATALAB_API_KEY` environment variable set

> [!NOTE]
>
> EU requests return a signed `result_url`; the REST examples below download it before reading the output. See [Regional Result Downloads](https://docs.datalab.to/docs/recipes/conversion/conversion-api-overview.md#regional-result-downloads), including the Python SDK 0.5.0 limitation.

## Choosing an Extraction Mode

| | Fast | Balanced (default) | Accurate |
| - | - | - | - |
| **Pricing** | \$2 / 1K pages (all-in) | \$7.50 / 1K pages (all-in) | \$15 / 1K pages (all-in) |
| **Per-field citations** | Yes | Yes | Yes |
| **Use when** | Lowest latency and highest throughput | Default choice for most documents | Complex layouts, dense tables, charts, or multi-page reasoning |

`$2 / 1K` (`fast`), `$7.50 / 1K` (`balanced`), and `$15 / 1K` (`accurate`) include parsing with no compute or output-field surcharges. Parse add-ons (such as `word_bboxes` or `chart_understanding`) and extra pipeline steps remain additive. Native spreadsheets read cells directly and use spreadsheet pricing. See [Billing](https://docs.datalab.to/platform/billing.md) and [pricing](https://www.datalab.to/pricing).

Legacy [`turbo` mode](https://docs.datalab.to/docs/recipes/structured-extraction/api-overview#extraction-modes) requests automatically alias to `fast` mode with parsing, per-field citations, and `$2 / 1K` all-in pricing.

## Schema Size

Balanced and accurate extraction accept up to **750 schema fields**. Count scalar fields inside objects and arrays; repeated array items do not multiply the schema field count. Schemas above this limit fail with an error asking you to split or simplify them.

Free accounts without a payment method also have a processing-cost limit; a request that exceeds it returns an error asking you to reduce the workload or upgrade.

## Quick Start

```python Python SDK theme={null}
import json
from datalab_sdk import DatalabClient, ExtractOptions

client = DatalabClient()

schema = {
    "type": "object",
    "properties": {
        "company_name": {"type": "string", "description": "Full legal name of the company"},
        "fiscal_year_end": {"type": "string", "description": "End date of the fiscal year (YYYY-MM-DD)"},
        "total_revenue": {"type": "number", "description": "Total revenue in the reporting currency"},
        "auditor_name": {"type": "string", "description": "Name of the external audit firm"}
    },
    "required": ["company_name", "fiscal_year_end"]
}

options = ExtractOptions(
    page_schema=json.dumps(schema),
    extraction_mode="balanced",
)

result = client.extract("annual_report.pdf", options=options)
extracted = json.loads(result.extraction_schema_json)

# Each extracted field comes with block-level citations
print(f"Company: {extracted['company_name']}")
print(f"Citations: {extracted['company_name_citations']}")
```

```bash cURL theme={null}
curl -X POST https://www.datalab.to/api/v1/extract \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -F "file=@annual_report.pdf" \
  -F "extraction_mode=balanced" \
  -F 'page_schema={"type":"object","properties":{"company_name":{"type":"string","description":"Full legal name"},"total_revenue":{"type":"number","description":"Total revenue"}}}'

# Poll request_check_url from response until status is "complete"
```

```python Python (requests) theme={null}
import requests, json, time, os

headers = {"X-API-Key": os.getenv("DATALAB_API_KEY")}

schema = {
    "type": "object",
    "properties": {
        "company_name": {"type": "string", "description": "Full legal name"},
        "total_revenue": {"type": "number", "description": "Total revenue"}
    }
}

with open("annual_report.pdf", "rb") as f:
    response = requests.post(
        "https://www.datalab.to/api/v1/extract",
        files={"file": ("annual_report.pdf", f, "application/pdf")},
        data={
            "page_schema": json.dumps(schema),
            "extraction_mode": "balanced"
        },
        headers=headers
    )

check_url = response.json()["request_check_url"]

delay = 0.3  # poll fast at first: most results are ready in seconds
while True:
    result = requests.get(check_url, headers=headers).json()
    if result.get("success") is False or result.get("status") == "failed":
        raise RuntimeError(result.get("error") or "Document processing failed")
    if result["status"] == "complete":
        if result.get("result_url"):
            download = requests.get(result["result_url"], timeout=60)
            download.raise_for_status()
            result = {**download.json(), **{k: v for k, v in result.items() if v is not None}}
        if result.get("success") is False:
            raise RuntimeError(result.get("error") or "Document processing failed")
        extracted = result["extraction_schema_json"]
        if isinstance(extracted, str):
            extracted = json.loads(extracted)
        print(json.dumps(extracted, indent=2))
        break
    time.sleep(delay)
    delay = min(delay * 1.15, 1)
```

> [!NOTE]
>
> `extraction_mode` controls extraction (`fast`, `balanced`, or `accurate`; legacy `turbo` forwards to `fast`).
>
> On `/api/v1/extract`, US extraction modes use `fast` parsing (Lumen Parse Flash), while EU `balanced` and `accurate` requests continue using `accurate` parsing on the legacy multi-pass pipeline. The legacy `mode` parameter is deprecated and ignored on `/api/v1/extract`. When `extraction_mode` is omitted, the team's configured default applies.

## Response Format

For each extracted property, `balanced` and `accurate` modes return the extracted value alongside a `_citations` sibling containing block IDs (the same citation shape as `fast` mode):

```json theme={null}
{
  "company_name": "Whitbread PLC",
  "company_name_citations": ["/page/0/Text/3", "/page/2/Table/1"],
  "fiscal_year_end": "2025-02-27",
  "fiscal_year_end_citations": ["/page/0/Text/5"]
}
```

Nested objects keep `_citations` beside each leaf property, and arrays of objects keep citations inside each item. Pass `citation_granularity="phrase"` (open beta) for word-level phrase citations.

> [!NOTE]
>
> All extraction modes (`fast`, `balanced`, and `accurate`) and all regions (US and EU) return extracted values and per-field `_citations` only, without `_meta` verification objects or `_score` confidence ratings.

## Next Steps

> [card] [Structured Extraction Overview](https://docs.datalab.to/docs/recipes/structured-extraction/api-overview.md)
>
> Schema format, response structure, and extraction tips

> [card] [Saved Schemas](https://docs.datalab.to/docs/recipes/structured-extraction/saved-schemas.md)
>
> Save and version schemas for reuse across requests

> [card] [Handling Long Documents](https://docs.datalab.to/docs/recipes/structured-extraction/handling-long-documents.md)
>
> Tips for extracting from 100+ page documents


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
