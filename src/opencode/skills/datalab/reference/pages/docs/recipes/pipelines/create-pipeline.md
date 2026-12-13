
# Create a Pipeline

> Build pipelines in the app or with the SDK to chain document processors.

**Before you begin**, make sure you have:

1. A [Datalab account](https://www.datalab.to/auth/sign_up) with an [API key](https://www.datalab.to/app/keys)
2. Python 3.11+ installed
3. The Datalab SDK: `pip install datalab-python-sdk`
4. Your `DATALAB_API_KEY` environment variable set

## Using the app

The [Pipelines](https://www.datalab.to/app/pipelines) page lists your pipelines and opens each one in a visual pipeline builder where you can:

1. **Create a pipeline** — click **Create pipeline** and choose a processor, or drop a document to parse it with Convert
2. **Add processors** — click to add convert, extract, segment, custom, or fill processors
3. **Configure each processor** — set processing mode, schemas, field data, and options in the configuration panel
4. **Test with a document** — run the pipeline and watch each processor complete in real-time
5. **Save and version** — name your pipeline and publish versions for production use

Edits in the builder auto-save as a draft, which the API runs with `version=0`. Your published versions remain unchanged until you explicitly publish a new version.

## Using the SDK

### Create a Pipeline

Define processors using `PipelineProcessor` and create the pipeline:

```python theme={null}
from datalab_sdk import DatalabClient, PipelineProcessor

client = DatalabClient()

steps = [
    PipelineProcessor(type="convert", settings={
        "mode": "balanced",
        "output_format": "markdown"
    }),
    PipelineProcessor(type="extract", settings={
        "page_schema": {
            "type": "object",
            "properties": {
                "title": {"type": "string", "description": "Document title"},
                "date": {"type": "string", "description": "Document date"},
                "summary": {"type": "string", "description": "Brief summary"}
            }
        }
    })
]

pipeline = client.create_pipeline(steps=steps)
print(f"Created: {pipeline.pipeline_id}")  # pl_XXXXX
```

The pipeline starts as an unsaved draft.

### Save the Pipeline

Name and save the pipeline so it appears in your pipeline list:

```python theme={null}
pipeline = client.save_pipeline(
    pipeline.pipeline_id,
    name="Document Summarizer"
)
print(f"Saved: {pipeline.name}")
```

### Update Steps

Update a pipeline's steps. This creates a draft if the pipeline has a published version:

```python theme={null}
updated_steps = [
    PipelineProcessor(type="convert", settings={
        "mode": "accurate",  # Changed from balanced
        "output_format": "markdown"
    }),
    PipelineProcessor(type="extract", settings={
        "page_schema": {
            "type": "object",
            "properties": {
                "title": {"type": "string"},
                "date": {"type": "string"},
                "summary": {"type": "string"},
                "author": {"type": "string"}  # Added field
            }
        }
    })
]

pipeline = client.update_pipeline(pipeline.pipeline_id, steps=updated_steps)
```

## Using the REST API

```bash Create theme={null}
curl -X POST https://www.datalab.to/api/v1/pipelines \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "steps": [
      {"type": "convert", "settings": {"mode": "balanced"}},
      {"type": "extract", "settings": {
        "page_schema": "{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"}}}"
      }}
    ]
  }'
```

```bash Save theme={null}
curl -X PUT https://www.datalab.to/api/v1/pipelines/PIPELINE_ID/save \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "Document Summarizer"}'
```

```bash Update steps theme={null}
curl -X PUT https://www.datalab.to/api/v1/pipelines/PIPELINE_ID \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "steps": [
      {"type": "convert", "settings": {"mode": "accurate"}},
      {"type": "extract", "settings": {
        "page_schema": "{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"}}}"
      }}
    ]
  }'
```

## Processor Configuration Reference

### Convert Processor

Controls how the document is parsed.

```python theme={null}
PipelineProcessor(type="convert", settings={
    "mode": "balanced",                  # fast, balanced, accurate
    "output_format": "markdown",         # markdown, html, json, chunks
    "paginate": True,                    # Add page delimiters
    "disable_image_extraction": False,   # Set True to skip image extraction
    "disable_image_captions": False,     # Set True to skip image captions
    "add_block_ids": False,              # Block IDs for citations
})
```

| Setting | Type | Default | Description |
| - | - | - | - |
| `mode` | str | `"fast"` | Processing mode |
| `output_format` | str | `"markdown"` | Output format |
| `paginate` | bool | `false` | Add page delimiters |
| `disable_image_extraction` | bool | `false` | Skip extracting images from the document |
| `disable_image_captions` | bool | `false` | Skip generating synthetic image captions |
| `include_headers_footers` | bool | `false` | Include page headers/footers |
| `add_block_ids` | bool | `false` | Add block IDs for citation tracking |
| `fence_synthetic_captions` | bool | `false` | Fence synthetic image captions |

### Extract Processor

Extracts structured data using a JSON schema. Requires a preceding `convert` processor (or `segment` / `custom`).

```python theme={null}
PipelineProcessor(type="extract", settings={
    "page_schema": {
        "type": "object",
        "properties": {
            "invoice_number": {"type": "string", "description": "Invoice ID"},
            "line_items": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "description": {"type": "string"},
                        "amount": {"type": "number"}
                    }
                }
            }
        }
    }
})
```

| Setting | Type | Description |
| - | - | - |
| `page_schema` | dict | JSON schema defining fields to extract |

> [!TIP]
>
> Use detailed `description` fields in your schema to improve extraction accuracy. Tell the model what to look for.

### Segment Processor

Splits a document into logical sections. Requires a preceding `convert` processor.

```python theme={null}
PipelineProcessor(type="segment", settings={
    "segmentation_schema": {
        "Cover Letter": "The cover letter or introductory section",
        "Resume": "The applicant's resume or CV",
        "References": "Reference letters or contact information"
    }
})
```

| Setting | Type | Description |
| - | - | - |
| `segmentation_schema` | dict | Map of section names to descriptions |

### Custom Processor

Applies use-case-specific customizations to convert output. Requires a preceding `convert` processor. See [Custom Processors](https://docs.datalab.to/docs/recipes/pipelines/custom-processors.md) for details.

```python theme={null}
PipelineProcessor(
    type="custom",
    settings={},
    custom_processor_id="cp_abc123"  # Your custom processor ID
)
```

| Field | Type | Description |
| - | - | - |
| `custom_processor_id` | str | ID of the custom processor (`cp_XXXXX`) |

### Fill Processor

Fills form fields in a PDF or image. `fill` is always the only step in a pipeline — it cannot be chained with `convert`, `extract`, or `segment`. Use it to apply versioning and execution tracking to your form-filling workflows.

```python theme={null}
PipelineProcessor(type="fill", settings={
    "field_data": {
        "full_name": {"value": "John Doe", "description": "Full legal name"},
        "date": {"value": "2024-01-15", "description": "Today's date"},
    },
    "context": "Employee onboarding form",  # Optional
})
```

| Setting | Type | Required | Description |
| - | - | - | - |
| `field_data` | dict | Yes | Map of field keys to `{value, description}` objects |
| `context` | str | No | Additional context to improve field matching |
| `confidence_threshold` | float | No | No effect. Accepted and ignored, so existing pipelines keep working. |

## List and Manage Pipelines

```python theme={null}
# List saved pipelines
result = client.list_pipelines(saved_only=True, limit=50)
for p in result["pipelines"]:
    print(f"{p.pipeline_id}: {p.name} (v{p.active_version})")

# Get a specific pipeline
pipeline = client.get_pipeline("pl_abc123")

# Archive (soft-delete)
client.archive_pipeline("pl_abc123")

# Restore
client.unarchive_pipeline("pl_abc123")
```

## Next Steps

> [card] [Pipeline Versioning](https://docs.datalab.to/docs/recipes/pipelines/pipeline-versioning.md)
>
> Manage drafts, publish versions, and pin production deployments.

> [card] [Run a Pipeline](https://docs.datalab.to/docs/recipes/pipelines/run-pipeline.md)
>
> Execute pipelines with overrides and track results.

> [card] [Structured Extraction](https://docs.datalab.to/docs/recipes/structured-extraction/api-overview.md)
>
> Deep dive on extraction schemas, modes, and citations.

> [card] [SDK Reference](https://docs.datalab.to/docs/welcome/sdk/pipelines.md)
>
> Full SDK reference for all pipeline methods.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
