
# Structured Extraction

> Extract structured data from documents using JSON schemas with the Datalab SDK.

> [!WARNING]
>
> A completed request can return `success=False` and `error` without raising an SDK exception. Check `result.success` before reading the output.
>
> SDK 0.6.0 and later downloads signed regional results automatically. Upgrade older SDKs or use the [REST polling and download flow](https://docs.datalab.to/docs/recipes/conversion/conversion-api-overview.md#regional-result-downloads).

## Basic Usage

```python theme={null}
import json
from datalab_sdk import DatalabClient, ExtractOptions

client = DatalabClient()

# Define a JSON schema for extraction
page_schema = json.dumps({
    "type": "object",
    "properties": {
        "invoice_number": {"type": "string", "description": "Invoice number"},
        "total": {"type": "number", "description": "Total amount due"},
        "vendor": {"type": "string", "description": "Vendor or company name"},
        "items": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "description": {"type": "string"},
                    "amount": {"type": "number"}
                }
            }
        }
    },
})

options = ExtractOptions(page_schema=page_schema)
result = client.extract("invoice.pdf", options=options)
if not result.success:
    raise RuntimeError(result.error or "Document processing failed")

# Access the extracted data
extracted = json.loads(result.extraction_schema_json)
print(extracted)
```

## Extract Options

Use `ExtractOptions` to configure extraction behavior:

| Option | Type | Default | Description |
| - | - | - | - |
| `page_schema` | str | Required unless using `schema_id` | JSON schema with `type="object"` and a root `properties` object. Mutually exclusive with `schema_id`. |
| `schema_id` | str | None | ID of a saved extraction schema (e.g. `sch_k8Hx9mP2nQ4v`). Mutually exclusive with `page_schema`. |
| `schema_version` | int | None | Schema version to pin to. Only valid with `schema_id`. |
| `checkpoint_id` | str | None | Checkpoint ID from a previous `convert()` call |
| `mode` | str | None | *Deprecated.* Parsing mode is managed automatically (`fast` parsing in the US and for `fast`/`turbo`; `accurate` for EU `balanced`/`accurate`). Setting `mode` emits a `DeprecationWarning` and is not sent to `/extract`. |
| `extraction_mode` | str | None | `"fast"`, `"balanced"`, or `"accurate"` (`"turbo"` is accepted and forwards to `"fast"`). When omitted, the team default applies. |
| `citation_granularity` | str | None | `"block"` (the API default) returns block IDs. `"phrase"` (open beta; the API may change) returns the matching words, their position and a match score, with a box only when the phrase can be located. See [Phrase-level citations](https://docs.datalab.to/docs/recipes/structured-extraction/api-overview.md#phrase-level-citations). |
| `output_format` | str | `"markdown"` | Output format: `"markdown"`, `"html"`, `"json"`, `"chunks"` |
| `save_checkpoint` | bool | `False` | Save checkpoint for reuse with subsequent calls |
| `max_pages` | int | None | Maximum number of pages to process |
| `page_range` | str | None | Specific pages to process (e.g., `"0-5,10"`). For spreadsheets, filters by sheet index. |
| `skip_cache` | bool | `False` | Skip cached results, force reprocessing |
| `webhook_url` | str | None | Webhook URL for completion notification |

> [!NOTE]
>
> Parsing on `/api/v1/extract` is managed automatically (`fast` parsing in the US and for `fast`/`turbo`; `accurate` parsing for EU `balanced`/`accurate` on the legacy pipeline; or reuses the parse from `checkpoint_id`). `ExtractOptions.mode` is deprecated: setting it emits a `DeprecationWarning` and the SDK omits it from the request. Passing `extraction_mode="turbo"` forwards to `"fast"`. Set `extraction_mode` explicitly when you need repeatable behavior across teams. To control the parse mode directly, run a `Convert -> Extract` pipeline or pass a `checkpoint_id` from `convert()`. See [Balanced and Accurate Extraction Modes](https://docs.datalab.to/docs/recipes/structured-extraction/balanced-mode.md).

> [!NOTE]
>
> **EU residency:** Agentic extraction is not yet available for EU-resident requests (`processing_location="eu"` or EU teams). EU `balanced` and `accurate` requests stay on the previous multi-pass pipeline with `accurate` parsing (`fast` still uses `fast` parsing), and use the previous additive extraction pricing. See [Balanced and Accurate Extraction Modes](https://docs.datalab.to/docs/recipes/structured-extraction/balanced-mode.md).

## Checkpoint Reuse

Use checkpoints to avoid re-parsing a document when running extraction after conversion. First convert with `save_checkpoint=True`, then extract using the returned `checkpoint_id`:

```python theme={null}
import json
from datalab_sdk import DatalabClient, ConvertOptions, ExtractOptions

client = DatalabClient()

# Step 1: Convert and save a checkpoint
convert_options = ConvertOptions(
    mode="accurate",
    save_checkpoint=True,
)
convert_result = client.convert("report.pdf", options=convert_options)
print(convert_result.markdown)

# Step 2: Extract using the checkpoint (no re-parsing needed)
page_schema = json.dumps({
    "type": "object",
    "properties": {
        "title": {"type": "string", "description": "Document title"},
        "author": {"type": "string", "description": "Author name"},
        "date": {"type": "string", "description": "Publication date"},
        "summary": {"type": "string", "description": "Brief summary of the document"},
    },
})

extract_options = ExtractOptions(
    page_schema=page_schema,
    checkpoint_id=convert_result.checkpoint_id,
)
extract_result = client.extract(options=extract_options)
extracted = json.loads(extract_result.extraction_schema_json)
print(extracted)
```

## Extraction Result

The result object contains the extracted data alongside standard conversion fields:

```python theme={null}
result = client.extract("invoice.pdf", options=options)

# Extracted structured data (JSON string)
extracted = json.loads(result.extraction_schema_json)
print(extracted["invoice_number"])
print(extracted["total"])

# Standard conversion fields are also available
print(result.success)
print(result.markdown)
print(result.page_count)
print(result.cost_breakdown)
```

`extraction_schema_json` is JSON text on this result. A pipeline's extract step result (`get_step_result()`) is a dict, and there `extraction_schema_json` is already a dict.

`extract()` reuses a checkpoint only when you pass `checkpoint_id`, so its `checkpoint_reused` is always `None`. Only [`segment()`](https://docs.datalab.to/docs/welcome/sdk/segmentation) reuses one on its own.

### Deprecated Confidence Score Fields

Background confidence scoring is retired. `result.extraction_score_average` and `result.extraction_scoring_status` stay on `ConversionResult` for backwards compatibility and are always `None` on new requests. Use per-field `<field>_citations` in `extraction_schema_json` to inspect source evidence.

## Async Usage

```python theme={null}
import asyncio
import json
from datalab_sdk import AsyncDatalabClient, ExtractOptions

async def extract_data():
    async with AsyncDatalabClient() as client:
        page_schema = json.dumps({
            "type": "object",
            "properties": {
                "title": {"type": "string", "description": "Document title"},
                "author": {"type": "string", "description": "Author name"},
            },
        })
        options = ExtractOptions(page_schema=page_schema)
        result = await client.extract("document.pdf", options=options)
        return json.loads(result.extraction_schema_json)

extracted = asyncio.run(extract_data())
print(extracted)
```

## Next Steps

> [card] [Extraction Recipe](https://docs.datalab.to/docs/recipes/structured-extraction/api-overview.md)
>
> Learn more about structured extraction patterns and best practices.

> [card] [Document Segmentation](https://docs.datalab.to/docs/welcome/sdk/segmentation.md)
>
> Segment documents into logical sections using schemas.

> [card] [Document Conversion](https://docs.datalab.to/docs/welcome/sdk/conversion.md)
>
> Convert documents to Markdown, HTML, JSON, or chunks.

> [card] [Batch Processing](https://docs.datalab.to/docs/recipes/conversion/batch-documents.md)
>
> Process multiple documents efficiently in parallel.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
