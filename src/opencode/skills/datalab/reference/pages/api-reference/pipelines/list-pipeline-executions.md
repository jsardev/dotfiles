
# List Pipeline Executions

> List recent executions for a pipeline.



## OpenAPI

````yaml https://www.datalab.to/openapi.json get /api/v1/pipelines/{pipeline_id}/executions
openapi: 3.1.0
info:
  title: Datalab API
  version: 0.0.1
servers:
  - url: https://www.datalab.to
    description: Datalab API
security: []
paths:
  /api/v1/pipelines/{pipeline_id}/executions:
    get:
      tags:
        - pipelines
      summary: List Pipeline Executions
      description: List recent executions for a pipeline.
      operationId: list_pipeline_executions_api_v1_pipelines__pipeline_id__executions_get
      parameters:
        - name: pipeline_id
          in: path
          required: true
          schema:
            type: string
            title: Pipeline Id
        - name: limit
          in: query
          required: false
          schema:
            type: integer
            maximum: 100
            minimum: 1
            default: 20
            title: Limit
        - name: offset
          in: query
          required: false
          schema:
            type: integer
            minimum: 0
            default: 0
            title: Offset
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
                $ref: '#/components/schemas/PipelineExecutionListResponse'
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
    PipelineExecutionListResponse:
      properties:
        executions:
          items:
            $ref: '#/components/schemas/PipelineExecutionResponse'
          type: array
          title: Executions
        total:
          type: integer
          title: Total
      type: object
      required:
        - executions
        - total
      title: PipelineExecutionListResponse
    HTTPValidationError:
      properties:
        detail:
          items:
            $ref: '#/components/schemas/ValidationError'
          type: array
          title: Detail
      type: object
      title: HTTPValidationError
    PipelineExecutionResponse:
      properties:
        progress_percent:
          anyOf:
            - type: integer
              maximum: 100
              minimum: 0
            - type: 'null'
          title: Progress Percent
          description: >-
            Estimated overall work completed. Null when unavailable; 100 only on
            successful completion.
        execution_id:
          type: string
          title: Execution Id
        pipeline_id:
          type: string
          title: Pipeline Id
        pipeline_version:
          type: integer
          title: Pipeline Version
        status:
          type: string
          title: Status
        steps:
          items:
            $ref: '#/components/schemas/PipelineExecutionStepResponse'
          type: array
          title: Steps
        started_at:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Started At
        completed_at:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Completed At
        created:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Created
        config_snapshot:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Config Snapshot
        input_config:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Input Config
        rate_breakdown:
          anyOf:
            - additionalProperties: true
              type: object
            - type: 'null'
          title: Rate Breakdown
      type: object
      required:
        - execution_id
        - pipeline_id
        - pipeline_version
        - status
        - steps
      title: PipelineExecutionResponse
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
    PipelineExecutionStepResponse:
      properties:
        step_index:
          type: integer
          title: Step Index
        step_type:
          type: string
          title: Step Type
        status:
          type: string
          title: Status
        lookup_key:
          anyOf:
            - type: string
            - type: 'null'
          title: Lookup Key
        result_url:
          anyOf:
            - type: string
            - type: 'null'
          title: Result Url
        started_at:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Started At
        finished_at:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Finished At
        error_message:
          anyOf:
            - type: string
            - type: 'null'
          title: Error Message
        checkpoint_id:
          anyOf:
            - type: string
            - type: 'null'
          title: Checkpoint Id
        checkpoint_reused:
          anyOf:
            - type: boolean
            - type: 'null'
          title: Checkpoint Reused
      type: object
      required:
        - step_index
        - step_type
        - status
      title: PipelineExecutionStepResponse
  securitySchemes:
    APIKeyHeader:
      type: apiKey
      in: header
      name: X-API-Key

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
