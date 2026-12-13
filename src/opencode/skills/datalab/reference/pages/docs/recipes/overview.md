
# Recipes Overview

> End-to-end guides for common document processing workflows.

Recipes are detailed, end-to-end guides with fully working code samples. Pick a recipe based on what you're trying to accomplish.

## By Use Case

> [card] [Build Production Pipelines](https://docs.datalab.to/docs/recipes/pipelines/pipeline-overview.md)
>
> Chain processors into versioned pipelines for production use

> [card] [Process PDFs for RAG/LLM](https://docs.datalab.to/docs/recipes/conversion/conversion-api-overview.md)
>
> Convert documents to markdown or chunks for retrieval-augmented generation

> [card] [Extract Invoice/Receipt Data](https://docs.datalab.to/docs/recipes/structured-extraction/api-overview.md)
>
> Pull structured fields (amounts, dates, line items) from financial documents

> [card] [Analyze Contracts](https://docs.datalab.to/docs/recipes/structured-extraction/api-overview.md)
>
> Extract parties, dates, and clauses from legal documents

> [card] [Process Research Papers](https://docs.datalab.to/docs/recipes/structured-extraction/api-overview.md)
>
> Extract titles, authors, abstracts, and citations from academic papers

> [card] [Fill Out Forms](https://docs.datalab.to/docs/recipes/form-filling/form-filling-api-overview.md)
>
> Automatically fill PDF and image forms with structured data

> [card] [Generate Documents](https://docs.datalab.to/docs/recipes/create-document/create-document-api-overview.md)
>
> Create Word documents from markdown with track changes

> [card] [Split Batch-Scanned PDFs](https://docs.datalab.to/docs/recipes/document-segmentation/auto-segmentation.md)
>
> Separate multi-document PDFs into individual documents

> [card] [Review Track Changes](https://docs.datalab.to/docs/recipes/extract-redlines-and-comments/track-changes-from-word-documents.md)
>
> Extract redlines, insertions, deletions, and comments from Word documents, PDFs, and images

## By Feature

| Feature | Description | Guide |
| - | - | - |
| Document Conversion | Convert PDFs, images, and office docs to markdown/HTML/JSON | [Guide](https://docs.datalab.to/docs/recipes/conversion/conversion-api-overview.md) |
| Batch Processing | Process multiple documents concurrently | [Guide](https://docs.datalab.to/docs/recipes/conversion/batch-documents.md) |
| Structured Extraction | Extract fields using JSON schemas | [Guide](https://docs.datalab.to/docs/recipes/structured-extraction/api-overview.md) |
| Long Document Handling | Strategies for 100+ page documents | [Guide](https://docs.datalab.to/docs/recipes/structured-extraction/handling-long-documents.md) |
| Document Segmentation | Split multi-document PDFs by section | [Guide](https://docs.datalab.to/docs/recipes/document-segmentation/auto-segmentation.md) |
| Form Fields | Detect fillable fields, labels and locations | [Guide](https://docs.datalab.to/docs/recipes/form-fields/form-fields-api-overview.md) |
| JATS XML and Accessible PDF | Run fixed published processors and review their verdicts (open beta) | [Guide](https://docs.datalab.to/docs/recipes/document-agent/jats-and-accessible-pdf.md) |
| Redaction | Remove selected information and review verification results (open beta) | [Guide](https://docs.datalab.to/docs/recipes/redaction/redaction-api-overview.md) |
| Form Filling | Fill PDF and image forms programmatically | [Guide](https://docs.datalab.to/docs/recipes/form-filling/form-filling-api-overview.md) |
| Create Document | Generate DOCX files from markdown | [Guide](https://docs.datalab.to/docs/recipes/create-document/create-document-api-overview.md) |
| File Upload | Upload and manage files for reuse | [Guide](https://docs.datalab.to/docs/recipes/file-management/file-upload-api.md) |
| Pipelines | Chain processors into versioned, reusable configurations | [Guide](https://docs.datalab.to/docs/recipes/pipelines/pipeline-overview.md) |
| Pipeline Versioning | Manage drafts, publish versions, pin production deployments | [Guide](https://docs.datalab.to/docs/recipes/pipelines/pipeline-versioning.md) |
| Track Changes | Extract redlines and comments from Word docs, PDFs, and images | [Guide](https://docs.datalab.to/docs/recipes/extract-redlines-and-comments/track-changes-from-word-documents.md) |
| Compare | Compare modes and settings side by side on your documents | [Guide](https://docs.datalab.to/docs/recipes/compare/overview.md) |

## Self-Hosted

Use [on-premises containers](https://docs.datalab.to/docs/on-prem/overview.md) to process documents on your own infrastructure. Supported endpoints and parameters differ from the cloud API; check the [feature parity table](https://docs.datalab.to/docs/on-prem/api.md#feature-parity) before adapting a recipe.

## Next Steps

> [card] [Quickstart](https://docs.datalab.to/docs/welcome/quickstart.md)
>
> Submit your first document and retrieve its output.

> [card] [Python SDK](https://docs.datalab.to/docs/welcome/sdk.md)
>
> Use typed clients with automatic polling.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
