
# Billing

> How Datalab's per-page pricing, credits, and usage tracking work.

Datalab bills for the processors and add-ons you run. Most have per-page rates; some also use measured compute costs. This page explains how billing works and how to manage your usage.

### Per-Page Pricing

Every API request consumes credits based on the number of pages processed:

* Charges are rounded up to the nearest cent.
* Rates vary by processor (convert, extract, segment, etc.) and processing mode.
* Bounding-box add-ons are billed on top of conversion. Table cell and list item boxes each include a word-prediction charge, counted once per request. See [Bounding Box Add-ons](https://docs.datalab.to/docs/recipes/conversion/conversion-api-overview.md#bounding-box-add-ons) for rates and combinations.

See the full rate card at [datalab.to/pricing](https://www.datalab.to/pricing).

### Compute-Based Charges

* **Cross-page merging** (`merge_cross_page`) adds a variable charge based on measured merge compute to the conversion rate. It is not a fixed per-page add-on.
* **Balanced and accurate extraction**: `balanced` ($7.50 / 1K pages) and `accurate` ($15 / 1K pages) use flat all-in per-page pricing (parsing included, no compute or output-field surcharge, excluding explicit accurate parse in custom pipelines and native spreadsheets).

> [!NOTE]
>
> **EU residency:** Agentic extraction and flat all-in pricing are not yet available for EU-resident requests (`processing_location="eu"` or EU teams). EU requests continue using the previous extraction rates, where complex requests can use compute-based pricing (the higher of the page-based amount and the compute-based amount) or incur an output-field charge for large results.

Review `cost_breakdown` in the completed response for the billed amount.

### Free Credit

New accounts get a one-time credit to try the API, with no credit card required:

* **$10** at signup with a work email address, and **$10** more when you add a card
* **$5** at signup with a personal email address, and **$5** more when you add a card

The credit does not expire. Adding a card puts the account on pay-as-you-go: once the credit runs out, usage is billed at the per-page rates, with no monthly fee, invoiced every \$15 or at the end of each billing cycle. Free accounts support up to 25 requests per minute. An account with no card gets **HTTP 402 Payment Required** with the error code `credits_exhausted` when the credit runs out, until it adds a card or starts a paid plan.

Accounts created before the one-time credit started keep their monthly usage allowance through November 30, 2026. An account with a card keeps it until the end of a billing cycle that started before then, and then continues on pay-as-you-go.

### Launch Plan

The **Launch** plan is $25/month and includes $25 of monthly usage at the same per-page rates. Usage beyond that is billed at those rates, invoiced every \$250 or at the end of each billing cycle. Launch supports up to 400 requests per minute.

Processors are additive — if you convert and then extract the same document, you pay for each step separately.

### Team Plan

For production workloads, the **Team** plan is \$400/month and includes:

* \$400 of monthly usage (same per-page rates)
* Production rate limits
* Clickthrough BAA/DPA
* SOC 2 report
* Additional custom processor capacity

### Annual Plans

Launch and Team are also sold annually: Launch is $300/year and Team is $4,800/year, the same as twelve monthly fees. The year's included usage ($300 on Launch, $4,800 on Team) is one pool that you can use in any month of the year. Usage beyond the pool is billed at the same per-page rates, invoiced every $250 on Launch or every $1,000 on Team.

From the [subscription page](https://www.datalab.to/app/subscription), a team admin can make these changes:

* Free to Launch or Team, monthly or annual
* Launch monthly to Launch annual, Team monthly, or Team annual
* Team monthly to Team annual
* Launch annual to Team annual

A move from a monthly plan to an annual plan credits the unused part of the current month. To move from an annual plan to a monthly plan, [contact support](mailto:support@datalab.to).

### DPA and BAA

A team admin can request a clickthrough DPA (data processing agreement) or BAA (business associate agreement) from the team settings page:

* **DPA**: annual Launch, Team (monthly or annual), and Enterprise.
* **BAA**: Team (monthly or annual) and Enterprise. The team must sign a DPA first.

[Contact us](https://www.datalab.to/contact) for Enterprise pricing with volume discounts and custom SLAs.

### Payment Failures and Grace Periods

When a payment fails, you will receive an email notification from Stripe.

* On failure, your account enters an `unpaid` state.
* A 24-hour grace period with a usage cap gives you time to resolve the issue.
* After the grace period, API access is blocked until payment is resolved.

Update your payment method in the [billing dashboard](https://www.datalab.to/app/subscription) or [contact support](mailto:support@datalab.to).

## Understanding Your Usage

### What Counts as a Page?

* **PDF files**: Each page in the PDF
* **Images**: Each image file counts as one page
* **Office documents**: Each page in the document
* **Multi-page TIFFs**: Each frame counts as a separate page
* **Spreadsheets**: Pricing varies by extraction mode:
  * **Simple mode**: 2,500 cells per page, capped at 100 pages (\$0.60) per sheet
  * **Advanced mode**: 500 cells per page, no cap
  * For files with multiple sheets, each sheet is calculated separately and then summed

### Monitoring Usage

Track usage through:

1. **Dashboard Overview**: Real-time usage statistics at [datalab.to/app](https://www.datalab.to/app)
2. **Usage Reports**: Detailed breakdown by processing type

Usage statistics may be slightly delayed.

## Next Steps

> [card] [API Limits](https://docs.datalab.to/docs/common/limits.md)
>
> Understand file size limits, page limits, and rate limiting.

> [card] [Error Codes](https://docs.datalab.to/platform/errors.md)
>
> Understand HTTP error codes and subscription errors.

> [card] [Quickstart](https://docs.datalab.to/docs/welcome/quickstart.md)
>
> Get started converting documents in minutes.

> [card] [Changelog](https://docs.datalab.to/platform/changelog.md)
>
> See the latest updates and changes to the Datalab platform.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
