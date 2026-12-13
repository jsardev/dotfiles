
# Convert Document

> Convert a PDF, image, or document to markdown, HTML, JSON, or chunks. Use save_checkpoint=true to save parsed state for later /extract or /segment calls.



## OpenAPI

````yaml https://www.datalab.to/openapi.json post /api/v1/convert
openapi: 3.1.0
info:
  title: Datalab API
  version: 0.0.1
servers:
  - url: https://www.datalab.to
    description: Datalab API
security: []
paths:
  /api/v1/convert:
    post:
      summary: Convert Document
      description: >-
        Convert a PDF, image, or document to markdown, HTML, JSON, or chunks.
        Use save_checkpoint=true to save parsed state for later /extract or
        /segment calls.
      operationId: convert_api_v1_convert_post
      parameters:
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
      requestBody:
        content:
          multipart/form-data:
            schema:
              $ref: '#/components/schemas/Body_convert_api_v1_convert_post'
      responses:
        '200':
          description: Successful Response
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/InitialResponse'
        '422':
          description: Validation Error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/HTTPValidationError'
      security:
        - APIKeyHeader: []
components:
  schemas:
    Body_convert_api_v1_convert_post:
      properties:
        file_url:
          anyOf:
            - type: string
            - type: 'null'
          title: File Url
          description: >-
            Optional file URL (http/https). If provided, the server will
            download and process it.
        mode:
          type: string
          title: Mode
          description: >-
            Which output mode to use. Valid values: 'lite' (lowest cost: fast
            CPU OCR that reads born-digital pages from their text layer; text,
            tables, lists and headings, no images, image captions or LLM
            passes), 'fast' (lowest latency), 'balanced' (balanced accuracy and
            latency), 'accurate' (highest accuracy).
          default: balanced
          choices:
            - lite
            - fast
            - balanced
            - accurate
          dashboard:
            description: Processing mode balancing speed and accuracy.
        max_pages:
          anyOf:
            - type: integer
            - type: 'null'
          title: Max Pages
          description: The maximum number of pages in the document to convert.
        page_range:
          anyOf:
            - type: string
            - type: 'null'
          title: Page Range
          description: >-
            The page range to convert, comma separated like 0,5-10,20. Overrides
            max_pages if provided.
          dashboard:
            description: >-
              Comma-separated page ranges to process, e.g. '0-2,4'. Leave empty
              for all pages.
        merge_cross_page:
          type: boolean
          title: Merge Cross Page
          description: >-
            Merge content that is split across pages back into single logical
            blocks: tables (long tables continued vertically, and wide tables
            printed as per-page column panels), paragraphs broken mid-sentence,
            and lists continued on the next page (continuation items keep the
            indent level of the list they belong to). Merged blocks carry a
            data-merged-pages attribute listing their source pages. Billed as a
            compute surcharge on the measured merge cost, like agent extraction.
          default: false
          dashboard:
            description: >-
              Beta. Merge tables, paragraphs, and lists split across pages into
              single logical blocks. Bills a variable compute surcharge based on
              the measured merge cost — generally around $0.50 per document —
              and applies on every run of this pipeline.
        paginate:
          type: boolean
          title: Paginate
          description: >-
            Whether to paginate the output. Each page will be separated by a
            horizontal rule with the page number.
          default: false
          dashboard:
            description: Separate output by page with horizontal rules.
        add_block_ids:
          type: boolean
          title: Add Block Ids
          description: >-
            Add data-block-id attributes to HTML elements for citation tracking.
            Only applies when output_format includes 'html'.
          default: false
        disable_html_prettify:
          type: boolean
          title: Disable Html Prettify
          description: >-
            Disable pretty-printing of the HTML output. By default the HTML is
            indented with each tag on its own line, which browsers render as
            visible extra spaces around inline tags (e.g. '( 23 )' instead of
            '(23)'). Set to True to receive compact HTML that renders exactly as
            parsed. Only applies when output_format includes 'html'.
          default: false
        exact_transcription:
          type: boolean
          title: Exact Transcription
          description: >-
            Transcribe text exactly as printed, character for character. Typos,
            misspellings, abbreviations, capitalization, punctuation and number
            or date formats in the document are kept instead of being corrected
            or normalized. Recommended when the output must match the source
            exactly (regulated, medical or legal documents).
          default: false
        include_markdown_in_chunks:
          type: boolean
          title: Include Markdown In Chunks
          description: Include markdown field in chunks and JSON output.
          default: false
        disable_image_extraction:
          type: boolean
          title: Disable Image Extraction
          description: Disable image extraction from the document.
          default: false
          dashboard: {}
        disable_image_captions:
          type: boolean
          title: Disable Image Captions
          description: Disable synthetic image captions/descriptions in output.
          default: false
          dashboard: {}
        word_bboxes:
          type: boolean
          title: Word Bboxes
          description: >-
            When enabled, predict per-word bounding boxes with confidence scores
            for each page. Each word is inlined into the HTML output as a span
            carrying data-bbox and data-confidence attributes (markdown output
            strips these).
          default: false
        fence_synthetic_captions:
          type: boolean
          title: Fence Synthetic Captions
          description: >-
            Wrap synthetic image captions with HTML comment markers for easy
            identification/removal.
          default: false
        output_format:
          anyOf:
            - type: string
            - type: 'null'
          title: Output Format
          description: >-
            The output format. Can be 'json', 'html', 'markdown', or 'chunks'.
            Defaults to 'markdown'. Comma separate multiple formats.
          dashboard:
            choices:
              - markdown
              - html
              - json
              - chunks
            description: Output format for the converted document.
            type: select
        token_efficient_markdown:
          type: boolean
          title: Token Efficient Markdown
          description: >-
            Optimize markdown for LLM token usage (compact tables, single-space
            indents).
          default: false
        skip_cache:
          type: boolean
          title: Skip Cache
          description: Skip the cache and re-run the conversion.
          default: false
          dashboard:
            description: Skip cache and re-run processing.
        save_checkpoint:
          type: boolean
          title: Save Checkpoint
          description: >-
            Save a checkpoint after conversion. The checkpoint_id in the
            response can be used with /extract or /segment to skip re-parsing.
          default: false
          dashboard:
            description: Save a checkpoint for later /extract or /segment calls.
        additional_config:
          anyOf:
            - type: string
            - type: 'null'
          title: Additional Config
          description: >-
            Additional configuration as a JSON string. Supported keys:
            'keep_pageheader_in_output', 'keep_pagefooter_in_output',
            'keep_spreadsheet_formatting'.
        extras:
          anyOf:
            - type: string
            - type: 'null'
          title: Extras
          description: >-
            Comma-separated list of extra features to enable. Currently
            supports: 'track_changes', 'chart_understanding',
            'table_cell_bboxes' (per-cell bounding boxes for each table, instead
            of one box for the whole table; includes word bounding boxes),
            'list_item_bboxes' (per-item bounding boxes for each list or list
            group, instead of one box for the whole list; includes word bounding
            boxes), 'extract_links', 'extract_bookmarks' (PDF outline/bookmark
            tree in metadata.pdf_bookmarks; safety-limit truncation is reported
            by metadata.pdf_bookmarks_truncated), 'infographic',
            'new_block_types'.
          dashboard:
            description: >-
              Comma-separated list of extra features to enable. Currently
              supports: 'track_changes', 'chart_understanding',
              'table_cell_bboxes' (per-cell bounding boxes for each table,
              instead of one box for the whole table; includes word bounding
              boxes), 'list_item_bboxes' (per-item bounding boxes for each list
              or list group, instead of one box for the whole list; includes
              word bounding boxes), 'extract_links', 'extract_bookmarks' (PDF
              outline/bookmark tree in metadata.pdf_bookmarks; safety-limit
              truncation is reported by metadata.pdf_bookmarks_truncated),
              'infographic', 'new_block_types'.
        webhook_url:
          anyOf:
            - type: string
            - type: 'null'
          title: Webhook Url
          description: Optional webhook URL to call when the request is complete.
        processing_location:
          anyOf:
            - type: string
            - type: 'null'
          title: Processing Location
          description: >-
            Optional residency region override (e.g. us, eu). When provided, use
            file_url or direct-upload; multipart uploads are rejected. When
            omitted, the request uses the team's configured residency and
            profile.
        file:
          anyOf:
            - type: string
              contentMediaType: application/octet-stream
            - type: 'null'
          title: File
          description: >-
            Input PDF, word document, powerpoint, or image file, uploaded as
            multipart form data.  Images must be png, jpg, or webp format.
      type: object
      title: Body_convert_api_v1_convert_post
    InitialResponse:
      properties:
        success:
          type: boolean
          title: Success
          description: Whether the request was successful.
          default: true
        error:
          anyOf:
            - type: string
            - type: 'null'
          title: Error
          description: >-
            If the request was not successful, this will contain an error
            message.
        request_id:
          type: string
          title: Request Id
          description: >-
            The ID of the request. This ID can be used to check the status of
            the request.
        request_check_url:
          type: string
          title: Request Check Url
          description: The URL to check the status of the request and get results.
        versions:
          anyOf:
            - additionalProperties: true
              type: object
            - type: string
            - type: 'null'
          title: Versions
          description: A dictionary of the versions of the libraries used in the request.
        checkpoint_reused:
          anyOf:
            - type: boolean
            - type: 'null'
          title: Checkpoint Reused
          description: >-
            True when this run automatically reused a checkpoint from a previous
            run of the same file, so the conversion step is not re-billed.
            Absent/None otherwise.
      type: object
      required:
        - request_id
        - request_check_url
      title: InitialResponse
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
