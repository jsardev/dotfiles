
# Redaction

> Remove selected information from PDFs and images, with verification results.

> [!NOTE]
>
> This feature is currently in beta. The API may change.

**Before you begin**, make sure you have:

1. A [Datalab account](https://www.datalab.to/auth/sign_up) with an [API key](https://www.datalab.to/app/keys)
2. Python 3.11+ installed
3. The Datalab SDK: `pip install datalab-python-sdk`
4. Your `DATALAB_API_KEY` environment variable set

## Submit a document

Send a multipart request to `POST https://www.datalab.to/api/v1/redact` with your
`X-API-Key` header and either a `file` upload or a `file_url`.

Choose a starting point:

| Preset | Removes | Keeps |
| - | - | - |
| `personal_information` | Private individuals' names, contact details and identifiers | Organisations, professional-role officials, record identifiers and transaction facts |
| `financial_details` | Financial account identifiers and payment credentials, including business accounts | Names, public bank routing details, dates, amounts and invoice identifiers |
| `business_confidentiality` | Customer/supplier identities, negotiated commercial terms and explicitly non-public business information | General provisions, structure and public reference information |
| `manuscript_anonymisation` | This paper's author identities, affiliations and correspondence details | Research content, references and publication identifiers |

Review and edit the rules for your document; these starting points are not
compliance guarantees. For specific requirements, provide `redaction_spec` as a
JSON object with a `goal`, `rules` and optional `keep` entries. Each rule has a
`label` and optional `id` and `detail`. Custom fields replace the corresponding
preset fields.

In the playground, **Custom rules** starts with empty Remove and Keep lists.
Add at least one Remove rule. Edits save automatically; replacing a customized
starting point or resetting rules asks before discarding edits. Visual and Raw
editing preserve the same rules.

Redaction reviews the whole document, up to 60 pages. PDF and image inputs are
supported. Page subsets are not supported.

## Python SDK

> [!NOTE]
>
> The following helpers require SDK 0.9.0 or later. Upgrade with `pip install --upgrade datalab-python-sdk`. If your installed version does not include them, use the REST endpoint above.

```python Python SDK theme={null}
from datalab_sdk import DatalabClient, RedactOptions

client = DatalabClient()
presets = client.get_redaction_presets()
print([preset["id"] for preset in presets["presets"]])

result = client.redact(
    "document.pdf",
    options=RedactOptions(preset="personal_information"),
)
if result.success and result.verdict == "PASS" and not result.withheld and result.output_base64:
    result.save_output("redacted.pdf")
else:
    print("Needs review:", result.verdict, result.failing_checks, result.error)
```

```bash cURL theme={null}
curl --fail-with-body https://www.datalab.to/api/v1/redact \
  -H "X-API-Key: $DATALAB_API_KEY" \
  -F "file=@document.pdf" \
  -F "preset=personal_information"

# Poll the request_check_url from the response.
curl --fail-with-body "$REQUEST_CHECK_URL" \
  -H "X-API-Key: $DATALAB_API_KEY"
```

`AsyncDatalabClient` supports the same methods with `await`. Redaction returns a typed result; it does not support `stream_response_to`. To supply custom rules, pass `RedactOptions(redaction_spec={"goal": "Remove private email addresses", "rules": [{"label": "Private email addresses"}]})`.

> [!WARNING]
>
> A returned PDF can fail verification. Check `verdict`, `withheld`, and `failing_checks` before using it. Passing `save_output` directly to `redact()` saves any available PDF, including one that needs review; save the returned result after checking it when you need this control.

## Retrieve the result

Poll the returned `request_check_url` until `status` is `complete`. The direct
response returns an available PDF as `output_base64`; regional requests may
provide a signed `result_url` for the result JSON instead.

The PDF is returned even when checks fail. Inspect `verdict` and `failing_checks`:
`PASS` means the checks passed; other verdicts mean the PDF needs review.
`withheld` is true only when no PDF
is available, rather than whenever a check fails.

The report provides `targets_removed_count`, `targets_not_found_count` and
redaction-box/page counts. Each entry of `failing_checks` has a stable check
`id`, a plain `label` and one outcome sentence in `details`. For example:

```json theme={null}
{"id": "R-DENSITY", "label": "Content preservation", "details": "We couldn't confirm that the redaction preserved the surrounding content."}
```

The report does not include removed text, rule explanations or
document-derived check details. `recovery` gives only `verdict_before` and
`verdict_after`.

The playground labels outputs that did not pass verification **Needs review**
and allows you to preview and download them alongside the check results.

## Pricing

On the current rate card, Redact starts at \$10 per 1,000 pages. The run bills the
greater of its page charge and compute charge (1.25× measured model cost), never
their sum. Higher-cost runs therefore incur additional usage fees above the page
price. The compute charge is a floor after any model-training discount on the
page charge. Completed runs are charged even when verification fails. A failed
run that consumed model tokens is charged for measured compute, without a page
charge. Validation rejections and failed runs with no measured model spend have
no compute charge. Existing contract and
legacy-plan rates can differ; the playground displays your team's quote. See
[pricing](https://www.datalab.to/pricing).

## Next Steps

> [card] [Pipeline API](https://docs.datalab.to/docs/recipes/pipelines/pipeline-overview.md)
>
> Run Redact as a standalone pipeline step.

> [card] [Playground](https://www.datalab.to/app/pipelines)
>
> Configure a preset or custom specification and inspect the result.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
