
# Version Policies

> How Datalab versions its API, SDK, and on-prem container, and our backwards-compatibility guarantees.

Datalab is designed to be enterprise-ready.

This means that we will not introduce breaking changes for top-level versions
and provide a clear upgrade path for version changes.

## API Policy

For any given API version, we will preserve:

* Existing input parameters
* Existing output parameters

However, we may do the following:

* Add additional optional inputs
* Add additional values to the output
* Change conditions for specific error types
* Add new variants to enum-like output values (for example, streaming event types)

## SDK Policy

The SDK is built on top of the API, so it will follow the same versioning principles.

## Model Output

We frequently update our models to improve accuracy and performance. This can
introduce subtle changes in outputs. At this time, we do not support version
pinning outside of enterprise plans. Contact us at
[support@datalab.to](mailto:support@datalab.to) for information.

## Next Steps

> [card] [Changelog](https://docs.datalab.to/platform/changelog.md)
>
> See the latest updates and changes to the Datalab platform.

> [card] [SDK Reference](https://docs.datalab.to/docs/welcome/sdk.md)
>
> Full Python SDK documentation with typed clients and async support.

> [card] [API Reference](https://docs.datalab.to/docs/welcome/api.md)
>
> REST API reference for document conversion, form filling, and file management.

> [card] [Error Codes](https://docs.datalab.to/platform/errors.md)
>
> Understand HTTP error codes and subscription errors.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
