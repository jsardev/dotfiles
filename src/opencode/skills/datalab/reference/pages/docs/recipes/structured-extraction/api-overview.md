
# Structured Extraction API

> Extract structured JSON from documents with a JSON schema, with a citation for every field. From $2 per 1,000 pages.

The Extract API fills in the fields of a JSON schema you define with values from your document, and returns a citation for each field. Pricing starts at \$2 per 1,000 pages in `fast` mode, with parsing included. See [Extraction Modes](#extraction-modes) for each mode's price and the [pricing page](https://www.datalab.to/pricing) for plans. New accounts get free credit, and signing up needs no card.

For an overview of the Extract processor and example use cases, see [Extract](https://www.datalab.to/platform/processors/extract).

**Before you begin**, make sure you have:

1. A [Datalab account](https://www.datalab.to/auth/sign_up) with an [API key](https://www.datalab.to/app/keys)
2. Python 3.11+ installed
3. The Datalab SDK: `pip install datalab-python-sdk`
4. Your `DATALAB_API_KEY` environment variable set

> [!NOTE]
>
> EU requests return a signed `result_url`; the REST examples below download it before reading the output. See [Regional Result Downloads](https://docs.datalab.to/docs/recipes/conversion/conversion-api-overview.md#regional-result-downloads), including the Python SDK 0.5.0 limitation.

> [!NOTE]
>
> **Building for production?** Use [Pipelines](https://docs.datalab.to/docs/recipes/pipelines/pipeline-overview.md) to chain processors, version your configuration, and deploy with a single API call.

## Quick Start

```python Python SDK theme={null}
import json
from datalab_sdk import DatalabClient, ExtractOptions

client = DatalabClient()

schema = {
    "type": "object",
    "properties": {
        "invoice_number": {"type": "string", "description": "Invoice ID or number"},
        "total_amount": {"type": "number", "description": "Total amount due"},
        "vendor_name": {"type": "string", "description": "Company or vendor name"}
    },
    "required": ["invoice_number", "total_amount"]
}

options = ExtractOptions(
    page_schema=json.dumps(schema),
)

result = client.extract("invoice.pdf", options=options)
extracted = json.loads(result.extraction_schema_json)
print(f"Invoice: {extracted['invoice_number']}")
print(f"Total: ${extracted['total_amount']}")
```

```bash cURL theme={null}
curl -X POST https://www.datalab.to/api/v1/extract \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -F "file=@invoice.pdf" \
  -F 'page_schema={"type":"object","properties":{"invoice_number":{"type":"string","description":"Invoice ID"},"total_amount":{"type":"number","description":"Total due"}}}'

# Poll request_check_url from response until status is "complete"
```

```python Python (requests) theme={null}
import requests, json, time, os

headers = {"X-API-Key": os.getenv("DATALAB_API_KEY")}

schema = {
    "type": "object",
    "properties": {
        "invoice_number": {"type": "string", "description": "Invoice ID"},
        "total_amount": {"type": "number", "description": "Total due"}
    }
}

with open("invoice.pdf", "rb") as f:
    response = requests.post(
        "https://www.datalab.to/api/v1/extract",
        files={"file": ("invoice.pdf", f, "application/pdf")},
        data={"page_schema": json.dumps(schema)},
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
        print(extracted)
        break
    time.sleep(delay)
    delay = min(delay * 1.15, 1)
```

## Extraction Modes

The `extraction_mode` form parameter controls how extraction runs. Parsing is managed automatically (`fast` parsing across all extraction modes in the US; `accurate` parsing for EU `balanced` and `accurate` on the legacy pipeline); the legacy `mode` parameter is deprecated and ignored on `/api/v1/extract`.

| Mode | Description | Rate | Latency |
| - | - | - | - |
| **fast** | Fast structured extraction with per-field citations and parsed output (`turbo` forwards to `fast`) | \$2 / 1K pages (all-in) | Lowest |
| **balanced** (default) | Agentic extraction with per-field citations | \$7.50 / 1K pages (all-in) | Low–Moderate |
| **accurate** | Deeper agentic extraction for complex layouts, charts, tables, and multi-page reasoning | \$15 / 1K pages (all-in) | Moderate–Higher |

All modes return extracted values and per-field `_citations` (without `_score` or `_meta` siblings), use flat all-in pricing (parsing included, no usage-based surcharge), and support `checkpoint_id` reuse. Passing `extraction_mode="turbo"` is still accepted and forwards to `fast`. Native spreadsheets parse cells directly and use spreadsheet pricing.

> [!NOTE]
>
> **EU residency:** Agentic extraction is not yet available for EU-resident requests (`processing_location="eu"` or EU teams). EU requests continue using the previous multi-pass pipeline ($15 / 1K `balanced` or $20 / 1K `accurate` base rate plus parsing and usage-based charges, `accurate` default parsing) and return the same values-and-citations response shape without `_meta` fields. See [Billing](https://docs.datalab.to/platform/billing.md) and [pricing](https://www.datalab.to/pricing).

> [!NOTE]
>
> `balanced` is the default. Teams that made an extraction request in the 30 days before June 4, 2026 default to `fast` instead. Pass `extraction_mode` explicitly to override the default in either case.

```python Python SDK theme={null}
import json
from datalab_sdk import DatalabClient, ExtractOptions

client = DatalabClient()
schema = {"type": "object", "properties": {"invoice_number": {"type": "string"}}}
options = ExtractOptions(page_schema=json.dumps(schema), extraction_mode="accurate")
result = client.extract("invoice.pdf", options=options)
print(result.extraction_schema_json)
```

```bash cURL theme={null}
curl -X POST https://www.datalab.to/api/v1/extract \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -F "file=@invoice.pdf" \
  -F 'page_schema={"type":"object","properties":{"invoice_number":{"type":"string"}}}' \
  -F "extraction_mode=accurate"

# Poll request_check_url from the response until status is complete or failed.
```

```python Python (requests) theme={null}
import json
import os
import time
import requests

headers = {"X-API-Key": os.environ["DATALAB_API_KEY"]}
schema = {"type": "object", "properties": {"invoice_number": {"type": "string"}}}
with open("invoice.pdf", "rb") as file:
    response = requests.post(
        "https://www.datalab.to/api/v1/extract",
        headers=headers,
        files={"file": ("invoice.pdf", file, "application/pdf")},
        data={"page_schema": json.dumps(schema), "extraction_mode": "accurate"},
    )
response.raise_for_status()
check_url = response.json()["request_check_url"]
delay = 0.3  # poll fast at first: most results are ready in seconds
while True:
    response = requests.get(check_url, headers=headers)
    response.raise_for_status()
    result = response.json()
    if result.get("success") is False or result.get("status") == "failed":
        raise RuntimeError(result.get("error", "Extraction failed"))
    if result.get("status") == "complete":
        if result.get("result_url"):
            download = requests.get(result["result_url"], timeout=60)
            download.raise_for_status()
            result = {**download.json(), **{k: v for k, v in result.items() if v is not None}}
        if result.get("success") is False:
            raise RuntimeError(result.get("error") or "Document processing failed")
        print(result["extraction_schema_json"])
        break
    time.sleep(delay)
    delay = min(delay * 1.15, 1)
```

See [Balanced and Accurate Extraction Modes](https://docs.datalab.to/docs/recipes/structured-extraction/balanced-mode.md) for mode details and parsing behavior.

## Schema Format

Use JSON Schema format to define what you want to extract:

```json theme={null}
{
  "type": "object",
  "properties": {
    "field_name": {
      "type": "string",
      "description": "Describe what this field contains"
    },
    "numeric_field": {
      "type": "number",
      "description": "A numeric value"
    },
    "list_field": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "nested_field": {"type": "string"}
        }
      }
    }
  },
  "required": ["field_name"]
}
```

### Tips for Better Extraction

1. **Use descriptive field names** - `invoice_number` is clearer than `id`
2. **Add descriptions** - The `description` field helps the model understand context
3. **Specify types correctly** - Use `number` for numeric values, `string` for text
4. **Use arrays for repeating data** - Line items, table rows, etc.

> [!WARNING]
>
> **Common schema pitfalls:**
>
> * Using vague field names like `data` or `info` — be specific (e.g., `invoice_number`, `total_amount`)
> * Forgetting `description` fields — these help the model understand what to extract
> * Setting `type: "string"` for numeric values — use `type: "number"` for amounts, quantities, etc.
> * Deeply nested schemas — keep schemas as flat as possible for better extraction accuracy

## Response

The extracted data is returned in `extraction_schema_json`:

```json theme={null}
{
  "status": "complete",
  "success": true,
  "json": {...},
  "extraction_schema_json": "{\"invoice_number\": \"INV-2024-001\", \"total_amount\": 1500.00, ...}",
  "page_count": 2
}
```

### Citation Tracking

Each extracted field includes citations to the source blocks:

```json theme={null}
{
  "invoice_number": "INV-2024-001",
  "invoice_number_citations": ["block_123", "block_124"],
  "total_amount": 1500.00,
  "total_amount_citations": ["block_456"]
}
```

Use these block IDs with the `json` output to trace extracted values back to the source document.

### Phrase-level citations

> [!NOTE]
>
> This feature is currently in open beta. The API may change.

Set `citation_granularity` to `"phrase"` to locate each value inside its block. Each citation then becomes an object with the exact words the value came from:

```python Python SDK theme={null}
import json
from datalab_sdk import DatalabClient, ExtractOptions

client = DatalabClient()
schema = {"type": "object", "properties": {"invoice_number": {"type": "string"}}}
options = ExtractOptions(page_schema=json.dumps(schema), citation_granularity="phrase")
result = client.extract("invoice.pdf", options=options)
print(json.loads(result.extraction_schema_json)["invoice_number_citations"])
```

```bash cURL theme={null}
curl -X POST https://www.datalab.to/api/v1/extract \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -F "file=@invoice.pdf" \
  -F 'page_schema={"type":"object","properties":{"invoice_number":{"type":"string"}}}' \
  -F "citation_granularity=phrase"

# Poll request_check_url from the response until status is complete or failed.
```

```python Python (requests) theme={null}
import json
import os
import time
import requests

headers = {"X-API-Key": os.environ["DATALAB_API_KEY"]}
schema = {"type": "object", "properties": {"invoice_number": {"type": "string"}}}
with open("invoice.pdf", "rb") as file:
    response = requests.post(
        "https://www.datalab.to/api/v1/extract",
        headers=headers,
        files={"file": ("invoice.pdf", file, "application/pdf")},
        data={"page_schema": json.dumps(schema), "citation_granularity": "phrase"},
    )
response.raise_for_status()
check_url = response.json()["request_check_url"]
delay = 0.3  # poll fast at first: most results are ready in seconds
while True:
    response = requests.get(check_url, headers=headers)
    response.raise_for_status()
    result = response.json()
    if result.get("success") is False or result.get("status") == "failed":
        raise RuntimeError(result.get("error", "Extraction failed"))
    if result.get("status") == "complete":
        if result.get("result_url"):
            download = requests.get(result["result_url"], timeout=60)
            download.raise_for_status()
            result = {**download.json(), **{k: v for k, v in result.items() if v is not None}}
        if result.get("success") is False:
            raise RuntimeError(result.get("error") or "Document processing failed")
        print(json.loads(result["extraction_schema_json"])["invoice_number_citations"])
        break
    time.sleep(delay)
    delay = min(delay * 1.15, 1)
```

```json theme={null}
{
  "invoice_number": "INV-2024-001",
  "invoice_number_citations": [
    {
      "block": "/page/0/Text/3",
      "page": 0,
      "text": "INV-2024-001",
      "offset": 16,
      "length": 12,
      "score": 1.0,
      "bbox": [612.0, 141.0, 798.0, 168.0]
    }
  ]
}
```

| Field | Description |
| - | - |
| `block` | The block that contains the value |
| `page` | Page index, starting at 0 |
| `text` | The words the value came from, quoted from the block |
| `offset`, `length` | Position of `text` within the block's text |
| `score` | `1.0` when the text matches up to case, spacing, number format, or date format. Lower for a close match. |
| `bbox` | Box around the words, in page pixels (the same coordinates as block `bbox` values in the `json` output). Present only when the phrase has its own box. |
| `bboxes` | One box per line, when the words span a line break |
| `value_index` | For an array of strings or numbers, the element this citation backs |

A value that cannot be located inside its block, such as a computed total or a `true`/`false` field, keeps a citation with only `block` and `page`. Phrase citations cost nothing extra.

## Schema Examples

### Financial Document

```python theme={null}
schema = {
    "type": "object",
    "properties": {
        "company_name": {"type": "string", "description": "Company name"},
        "fiscal_year": {"type": "string", "description": "Fiscal year"},
        "total_revenue": {"type": "number", "description": "Total revenue in dollars"},
        "net_income": {"type": "number", "description": "Net income in dollars"},
        "eps": {"type": "number", "description": "Earnings per share"}
    }
}
```

### Scientific Paper

```python theme={null}
schema = {
    "type": "object",
    "properties": {
        "title": {"type": "string", "description": "Paper title"},
        "authors": {
            "type": "array",
            "items": {"type": "string"},
            "description": "List of author names"
        },
        "abstract": {"type": "string", "description": "Paper abstract"},
        "keywords": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Keywords or tags"
        }
    }
}
```

### Contract

```python theme={null}
schema = {
    "type": "object",
    "properties": {
        "parties": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "role": {"type": "string"}
                }
            }
        },
        "effective_date": {"type": "string", "description": "Contract start date"},
        "termination_date": {"type": "string", "description": "Contract end date"},
        "total_value": {"type": "number", "description": "Total contract value"}
    }
}
```

## Using Checkpoints

If you already converted a document with `save_checkpoint=True` using the [Convert API](https://docs.datalab.to/docs/recipes/conversion/conversion-api-overview.md), pass the `checkpoint_id` to `ExtractOptions` to skip re-parsing. Send the checkpoint without a file or file URL. A checkpoint expires 24 hours after its file was first submitted. After that, send the file again.

```python theme={null}
from datalab_sdk import DatalabClient, ConvertOptions, ExtractOptions
import json

client = DatalabClient()

# Step 1: Convert and save checkpoint
convert_result = client.convert("invoice.pdf", options=ConvertOptions(save_checkpoint=True))
checkpoint_id = convert_result.checkpoint_id

# Step 2: Extract using checkpoint (no re-parsing needed)
schema = {
    "type": "object",
    "properties": {
        "invoice_number": {"type": "string", "description": "Invoice ID"},
        "total_amount": {"type": "number", "description": "Total due"}
    }
}

options = ExtractOptions(
    page_schema=json.dumps(schema),
    checkpoint_id=checkpoint_id
)
result = client.extract(options=options)
extracted = json.loads(result.extraction_schema_json)
```

The extract endpoint accepts the following parameters: `file` or `file_url`, `page_schema` or `schema_id` (one is required), `schema_version`, `extraction_mode`, `citation_granularity`, `output_format`, `skip_cache`, `max_pages`, `page_range`, `save_checkpoint`, `checkpoint_id`, `webhook_url`, and `processing_location` (e.g. `"eu"` — routes processing and storage to EU infrastructure; requires `file_url` or a pre-uploaded `datalab://` reference instead of a multipart upload).

### Using Saved Schemas

Instead of passing `page_schema` inline, you can save schemas to Datalab and reference them by ID. This avoids repeating the schema in every request and enables versioning.

```bash theme={null}
curl -X POST https://www.datalab.to/api/v1/extract \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -F "file=@invoice.pdf" \
  -F "schema_id=sch_k8Hx9mP2nQ4v"
```

Pass `schema_version` to pin to a specific schema version; omit it to always use the latest. See [Saved Schemas](https://docs.datalab.to/docs/recipes/structured-extraction/saved-schemas.md) for full CRUD API reference.

## Using the app

Create and test schemas visually in an Extract pipeline on the [Pipelines](https://www.datalab.to/app/pipelines) page:

1. Upload a sample document
2. Define fields in the visual editor
3. Switch to JSON Editor to copy the schema
4. Test extraction before deploying

## Next Steps

> [card] [Balanced and Accurate Extraction Modes](https://docs.datalab.to/docs/recipes/structured-extraction/balanced-mode.md)
>
> Agentic extraction modes, flat all-in pricing, and parse behavior

> [card] [Saved Schemas](https://docs.datalab.to/docs/recipes/structured-extraction/saved-schemas.md)
>
> Create reusable schemas and reference them by ID — no need to repeat the schema in each request

> [card] [Handling Long Documents](https://docs.datalab.to/docs/recipes/structured-extraction/handling-long-documents.md)
>
> Strategies for extracting from 100+ page documents


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
