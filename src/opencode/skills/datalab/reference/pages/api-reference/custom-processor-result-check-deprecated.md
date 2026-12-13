
# Custom Processor Result Check (Deprecated)

> Poll this endpoint to check the status of a Custom Processor request and retrieve the results. Deprecated: custom processors are superseded by agent processors. Run POST /api/v1/agent with processor=<your custom processor id> (optionally pinned as <id>@<version>.0). An equivalent agent processor has already been created for every custom processor.



## OpenAPI

````yaml https://www.datalab.to/openapi.json get /api/v1/custom-processor/{request_id}
openapi: 3.1.0
info:
  title: Datalab API
  version: 0.0.1
servers:
  - url: https://www.datalab.to
    description: Datalab API
security: []
paths:
  /api/v1/custom-processor/{request_id}:
    get:
      summary: Custom Processor Result Check (Deprecated)
      description: >-
        Poll this endpoint to check the status of a Custom Processor request and
        retrieve the results. Deprecated: custom processors are superseded by
        agent processors. Run POST /api/v1/agent with processor=<your custom
        processor id> (optionally pinned as <id>@<version>.0). An equivalent
        agent processor has already been created for every custom processor.
      operationId: result_response_api_v1_custom_processor__request_id__get
      parameters:
        - name: request_id
          in: path
          required: true
          schema:
            type: string
            title: Request Id
        - name: wos-session
          in: cookie
          required: false
          schema:
            type: string
            title: Wos-Session
        - name: datalab_active_team
          in: cookie
          required: false
          schema:
            type: string
            title: Datalab Active Team
      responses:
        '200':
          description: Successful Response
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/MarkerFinalResponse'
        '422':
          description: Validation Error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/HTTPValidationError'
      deprecated: true
      security:
        - APIKeyHeader: []
components:
  schemas:
    MarkerFinalResponse:
      properties:
        progress_percent:
          anyOf:
            - type: integer
              maximum: 100
              minimum: 0
            - type: 'null'
          title: Progress Percent
          description: >-
            Estimated overall work completed, from 0 to 100. May pause; not an
            estimate of time remaining. Null when unavailable. 100 means a
            successful result is ready.
        status:
          type: string
          title: Status
          description: >-
            The status of the request. Should be 'complete' when the request is
            done.
        result_url:
          anyOf:
            - type: string
            - type: 'null'
          title: Result Url
          description: >-
            Signed URL for downloading the completed result JSON when direct
            result download is required.
        expires_in:
          anyOf:
            - type: integer
            - type: 'null'
          title: Expires In
          description: Number of seconds until result_url expires.
        output_format:
          anyOf:
            - type: string
            - type: 'null'
          title: Output Format
          description: The format of the output.  'markdown' or 'json'.
        chunks:
          anyOf:
            - additionalProperties: true
              type: object
            - type: string
            - type: 'null'
          title: Chunks
          description: >-
            The output in chunks format.  The top-level key 'blocks' contains a
            list of blocks from the document with metadata.
        json:
          anyOf:
            - additionalProperties: true
              type: object
            - type: string
            - type: 'null'
          title: Json
          description: The JSON representation of the PDF if the output format is 'json'.
        markdown:
          anyOf:
            - type: string
            - type: 'null'
          title: Markdown
          description: >-
            The markdown representation of the PDF if the output format is
            'markdown'.
        html:
          anyOf:
            - type: string
            - type: 'null'
          title: Html
          description: The HTML representation of the PDF if the output format is 'html'.
        extraction_schema_json:
          anyOf:
            - type: string
            - type: 'null'
          title: Extraction Schema Json
          description: >-
            The filled-in extraction schema as a JSON string. Extracted fields
            include sibling <field>_citations lists referencing source blocks
            (or phrase citations when citation_granularity='phrase').
        extraction_score_average:
          anyOf:
            - type: number
            - type: 'null'
          title: Extraction Score Average
          description: >-
            Deprecated: background extraction confidence scoring is retired.
            Always null for new requests; historical scored runs may still
            return a 0-5 average.
        extraction_scoring_status:
          anyOf:
            - type: string
              enum:
                - complete
                - partial
                - failed
            - type: 'null'
          title: Extraction Scoring Status
          description: >-
            Deprecated: background extraction confidence scoring is retired.
            Always null for new requests; historical scored runs may return
            'complete', 'partial', or 'failed'.
        extraction_mode:
          anyOf:
            - type: string
            - type: 'null'
          title: Extraction Mode
          description: >-
            The extraction mode used for this request: 'turbo', 'fast',
            'balanced', or 'accurate'.
        segmentation_results:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Segmentation Results
          description: >-
            Results of document segmentation showing page ranges for each
            identified segment. Contains segment names, page ranges, and
            confidence levels (high/medium/low).
        segmentation_schema:
          anyOf:
            - type: string
            - type: 'null'
          title: Segmentation Schema
          description: >-
            The segmentation schema that was applied to this request, echoed
            back for reference.
        images:
          anyOf:
            - additionalProperties:
                type: string
              type: object
            - type: 'null'
          title: Images
          description: >-
            A dictionary of the images in the PDF, where the key is the filename
            for the image, and the value is the base64 encoded image.  Images
            should be stored in the same directory as the PDF.
        metadata:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Metadata
          description: A dictionary of metadata about the PDF and the conversion process.
        success:
          anyOf:
            - type: boolean
            - type: 'null'
          title: Success
          description: Whether the conversion was successful.
        error:
          anyOf:
            - type: string
            - type: 'null'
          title: Error
          description: >-
            If the conversion was not successful, this will contain an error
            message.
        parse_quality_score:
          anyOf:
            - type: number
            - type: 'null'
          title: Parse Quality Score
          description: The parse quality score of the output, if available.
        page_count:
          anyOf:
            - type: integer
            - type: 'null'
          title: Page Count
          description: The number of pages that were converted.
        total_cost:
          anyOf:
            - type: number
            - type: 'null'
          title: Total Cost
          description: The total cost of the conversion.
          deprecated: true
        cost_breakdown:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Cost Breakdown
          description: >-
            A dictionary of the cost breakdown of this request. Includes the
            list cost without discounts and final cost to clients after any
            discounts (e.g. for opting into model training).
        runtime:
          anyOf:
            - type: number
            - type: 'null'
          title: Runtime
          description: The runtime of the conversion.
        checkpoint_id:
          anyOf:
            - type: string
            - type: 'null'
          title: Checkpoint Id
          description: >-
            The ID of the checkpoint that was created for this conversion.  This
            can be used to retrieve the checkpoint later.
        versions:
          anyOf:
            - additionalProperties: true
              type: object
            - type: string
            - type: 'null'
          title: Versions
          description: A dictionary of the versions of the libraries used in the request.
      type: object
      required:
        - status
      title: MarkerFinalResponse
    HTTPValidationError:
      properties:
        detail:
          items:
            $ref: '#/components/schemas/ValidationError'
          type: array
          title: Detail
      type: object
      title: HTTPValidationError
    ValidationError:
      properties:
        loc:
          items:
            anyOf:
              - type: string
              - type: integer
          type: array
          title: Location
        msg:
          type: string
          title: Message
        type:
          type: string
          title: Error Type
        input:
          title: Input
        ctx:
          type: object
          title: Context
      type: object
      required:
        - loc
        - msg
        - type
      title: ValidationError
  securitySchemes:
    APIKeyHeader:
      type: apiKey
      in: header
      name: X-API-Key

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
