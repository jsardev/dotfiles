
# Update Pipeline

> Update pipeline steps and name. This is the auto-save path.

It never changes is_saved: a draft keeps its name here and stays a draft
until the save route promotes it.



## OpenAPI

````yaml https://www.datalab.to/openapi.json put /api/v1/pipelines/{pipeline_id}
openapi: 3.1.0
info:
  title: Datalab API
  version: 0.0.1
servers:
  - url: https://www.datalab.to
    description: Datalab API
security: []
paths:
  /api/v1/pipelines/{pipeline_id}:
    put:
      tags:
        - pipelines
      summary: Update Pipeline
      description: |-
        Update pipeline steps and name. This is the auto-save path.

        It never changes is_saved: a draft keeps its name here and stays a draft
        until the save route promotes it.
      operationId: update_pipeline_api_v1_pipelines__pipeline_id__put
      parameters:
        - name: pipeline_id
          in: path
          required: true
          schema:
            type: string
            title: Pipeline Id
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
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/UpdatePipelineRequest'
      responses:
        '200':
          description: Successful Response
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/PipelineResponse'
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
    UpdatePipelineRequest:
      properties:
        steps:
          anyOf:
            - items:
                $ref: '#/components/schemas/PipelineStep'
              type: array
              minItems: 1
            - type: 'null'
          title: Steps
          description: Ordered list of pipeline steps
      type: object
      title: UpdatePipelineRequest
    PipelineResponse:
      properties:
        id:
          type: integer
          title: Id
        pipeline_id:
          type: string
          title: Pipeline Id
        name:
          anyOf:
            - type: string
            - type: 'null'
          title: Name
        steps:
          items: {}
          type: array
          title: Steps
        is_saved:
          type: boolean
          title: Is Saved
        archived:
          type: boolean
          title: Archived
        active_version:
          type: integer
          title: Active Version
        created:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Created
        updated:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Updated
        reused:
          type: boolean
          title: Reused
          default: false
        draft_differs:
          type: boolean
          title: Draft Differs
          default: false
      type: object
      required:
        - id
        - pipeline_id
        - name
        - steps
        - is_saved
        - archived
        - active_version
        - created
        - updated
      title: PipelineResponse
    HTTPValidationError:
      properties:
        detail:
          items:
            $ref: '#/components/schemas/ValidationError'
          type: array
          title: Detail
      type: object
      title: HTTPValidationError
    PipelineStep:
      properties:
        type:
          title: Type
          description: The type of processing step
          type: string
          enum:
            - convert
            - extract
            - segment
            - custom
            - fill
            - redact
        settings:
          additionalProperties: true
          type: object
          title: Settings
          description: >-
            Step-specific executor settings. For extract steps, includes
            'page_schema' (JSON string, same format as the /extract endpoint's
            page_schema). For segment steps, includes 'segmentation_schema'
            (JSON string, same format as the /segment endpoint's
            segmentation_schema). These flow directly to the executor via
            config.update(settings).
        custom_processor_id:
          anyOf:
            - type: string
              maxLength: 64
            - type: 'null'
          title: Custom Processor Id
          description: Custom processor ID (cp_XXXXX) for custom steps
        pending_check_url:
          anyOf:
            - type: string
              maxLength: 2048
            - type: 'null'
          title: Pending Check Url
          description: >-
            URL to poll for processor creation status (temporary, cleared on
            completion)
        pending_name:
          anyOf:
            - type: string
              maxLength: 200
            - type: 'null'
          title: Pending Name
          description: >-
            Display name while processor is generating (temporary, cleared on
            completion)
      type: object
      required:
        - type
      title: PipelineStep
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
