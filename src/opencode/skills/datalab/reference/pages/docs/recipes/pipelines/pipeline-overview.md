
# Pipelines

> Build versioned document processing pipelines by chaining processors together.

Pipelines chain processors — convert, extract, segment, and custom — into a single reusable unit. Define a pipeline once, version it, and run it against any document with one API call.

**Before you begin**, make sure you have:

1. A [Datalab account](https://www.datalab.to/auth/sign_up) with an [API key](https://www.datalab.to/app/keys)
2. Python 3.11+ installed
3. The Datalab SDK: `pip install datalab-python-sdk`
4. Your `DATALAB_API_KEY` environment variable set

## Why Pipelines

Individual endpoints like `/convert` and `/extract` work well for one-off tasks. Pipelines are better when you need to:

* **Chain processors** — Convert a document, then extract structured data, in one call
* **Version your configuration** — Pin production integrations to a specific version while iterating on drafts
* **Standardize processing** — Share pipeline configurations across your team
* **Track execution** — Monitor each processor's status as a pipeline runs

> [!NOTE]
>
> You can build pipelines visually on the [Pipelines](https://www.datalab.to/app/pipelines) page or programmatically via the SDK and API.

## How Pipelines Work

A pipeline is an ordered chain of processors. Each processor processes the document and passes its output to the next via checkpoints.

```
convert → segment → extract
```

Most pipelines start with `convert`. The `fill` processor is the exception — it runs as a standalone step and cannot be chained.

### Processor Types

| Processor | Description | Can Follow |
| - | - | - |
| `convert` | Parse document to markdown/HTML/JSON | Must be first |
| `segment` | Split document into logical sections | `convert` |
| `extract` | Extract structured data using a JSON schema | `convert`, `segment`, `custom` |
| `custom` | Run a [custom processor](https://docs.datalab.to/docs/recipes/pipelines/custom-processors.md) | `convert` |
| `fill` | Fill form fields in a PDF or image | Standalone only |

### Composition Rules

* Every pipeline starts with a `convert` or `fill` processor
* `extract` is always terminal (nothing can follow it)
* `segment` can feed into `extract`
* `custom` can feed into `extract`
* `fill` is always standalone — it cannot follow or precede other processors

Common patterns:

| Pattern | Use Case |
| - | - |
| `convert` | Simple document parsing |
| `convert → extract` | Parse and extract structured fields |
| `convert → segment` | Parse and split into sections |
| `convert → segment → extract` | Split, then extract from each section |
| `convert → custom → extract` | Apply custom processing, then extract |
| `fill` | Version and track form-filling workflows |

## Pipeline Lifecycle

Pipelines have three states:

1. **Draft** — Edits auto-save. Not versioned yet.
2. **Saved** — Named and visible in your pipeline list.
3. **Published** — An immutable version snapshot. Safe to use in production.

```
Create (draft) → Save (named) → Publish version (immutable)
         ↑                              |
         └──── Edit (new draft) ←───────┘
```

Saving doesn't publish, and you can publish without saving first.

When you edit a published pipeline, your changes go into a draft. The published version remains unchanged until you publish a new version. You can discard the draft at any time to revert it, or [roll back](https://docs.datalab.to/docs/recipes/pipelines/pipeline-versioning.md#discard-a-draft) to an earlier version, which then becomes the version that unpinned runs use.

See [Pipeline Versioning](https://docs.datalab.to/docs/recipes/pipelines/pipeline-versioning.md) for the full lifecycle.

## Quick Example

Create a pipeline that converts a document and extracts invoice data:

```python Python SDK theme={null}
from datalab_sdk import DatalabClient, PipelineProcessor

client = DatalabClient()

# Define steps
steps = [
    PipelineProcessor(type="convert", settings={"mode": "balanced"}),
    PipelineProcessor(type="extract", settings={
        "page_schema": {
            "type": "object",
            "properties": {
                "invoice_number": {"type": "string"},
                "total_amount": {"type": "number"},
                "vendor_name": {"type": "string"}
            }
        }
    })
]

# Create and save
pipeline = client.create_pipeline(steps=steps)
pipeline = client.save_pipeline(pipeline.pipeline_id, name="Invoice Extractor")

# Run on a document
execution = client.run_pipeline(
    pipeline.pipeline_id,
    file_path="invoice.pdf"
)

# Poll until complete
execution = client.get_pipeline_execution(
    execution.execution_id,
    max_polls=300
)

# Stop if the run didn't finish
if execution.status != "completed":
    raise RuntimeError(f"Pipeline run ended as {execution.status}")

# The extract step's fields. step_index counts from 0: convert is 0, extract is 1.
# The step result also holds the full markdown and block tree, so print only the fields.
result = client.get_step_result(execution.execution_id, step_index=1)
print(result["extraction_schema_json"])
```

```bash cURL theme={null}
# Create pipeline
curl -X POST https://www.datalab.to/api/v1/pipelines \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "steps": [
      {"type": "convert", "settings": {"mode": "balanced"}},
      {"type": "extract", "settings": {
        "page_schema": {
          "type": "object",
          "properties": {
            "invoice_number": {"type": "string"},
            "total_amount": {"type": "number"}
          }
        }
      }}
    ]
  }'

# Save pipeline (use pipeline_id from response)
curl -X PUT https://www.datalab.to/api/v1/pipelines/PIPELINE_ID/save \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "Invoice Extractor"}'

# Run pipeline
curl -X POST https://www.datalab.to/api/v1/pipelines/PIPELINE_ID/run \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -F "file=@invoice.pdf"

# Poll execution (use execution_id from response)
curl https://www.datalab.to/api/v1/pipelines/executions/EXECUTION_ID \
  -H "X-API-Key: $DATALAB_API_KEY"
```

```python Python (requests) theme={null}
import os, time, requests, json

BASE = "https://www.datalab.to/api/v1"
headers = {"X-API-Key": os.getenv("DATALAB_API_KEY")}

# Create pipeline
resp = requests.post(f"{BASE}/pipelines", headers={
    **headers, "Content-Type": "application/json"
}, json={
    "steps": [
        {"type": "convert", "settings": {"mode": "balanced"}},
        {"type": "extract", "settings": {
            "page_schema": json.dumps({
                "type": "object",
                "properties": {
                    "invoice_number": {"type": "string"},
                    "total_amount": {"type": "number"}
                }
            })
        }}
    ]
})
pipeline_id = resp.json()["pipeline_id"]

# Save
requests.put(f"{BASE}/pipelines/{pipeline_id}/save",
    headers={**headers, "Content-Type": "application/json"},
    json={"name": "Invoice Extractor"})

# Run
with open("invoice.pdf", "rb") as f:
    resp = requests.post(f"{BASE}/pipelines/{pipeline_id}/run",
        headers=headers,
        files={"file": ("invoice.pdf", f, "application/pdf")})
execution_id = resp.json()["execution_id"]

# Poll
delay = 0.3  # poll fast at first: most results are ready in seconds
for _ in range(300):
    resp = requests.get(f"{BASE}/pipelines/executions/{execution_id}",
        headers=headers)
    data = resp.json()
    if data["status"] in ("completed", "failed"):
        break
    time.sleep(delay)
    delay = min(delay * 1.15, 1)

# Get step result
resp = requests.get(
    f"{BASE}/pipelines/executions/{execution_id}/steps/1/result",
    headers=headers)
print(resp.json())
```

## Pipelines vs Individual Endpoints

| | Individual Endpoints | Pipelines |
| - | - | - |
| **Processors** | One at a time | Chain multiple processors |
| **Versioning** | None | Draft, saved, published versions |
| **Configuration** | Pass options per request | Configure once, reuse |
| **App** | Playground | Full pipeline builder |
| **Best for** | Quick tests, simple tasks | Production integrations |

Individual endpoints (`/convert`, `/extract`, `/segment`) are not going away. Use them for simple, one-off processing. Use Pipelines when you need repeatability, versioning, or multi-processor chains.

## Next Steps

> [card] [Create a Pipeline](https://docs.datalab.to/docs/recipes/pipelines/create-pipeline.md)
>
> Build your first pipeline in the app or with the SDK.

> [card] [Pipeline Versioning](https://docs.datalab.to/docs/recipes/pipelines/pipeline-versioning.md)
>
> Manage drafts, versions, and production deployments.

> [card] [Run a Pipeline](https://docs.datalab.to/docs/recipes/pipelines/run-pipeline.md)
>
> Execute pipelines with overrides, polling, and webhooks.

> [card] [SDK Reference](https://docs.datalab.to/docs/welcome/sdk/pipelines.md)
>
> Full SDK reference for all pipeline methods.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
