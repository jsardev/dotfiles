
# Get Pipelines Using Processor

> List pipelines (from the Pipeline table) that reference this custom processor
in their steps JSON.



## OpenAPI

````yaml https://www.datalab.to/openapi.json get /api/v1/custom_pipelines/{processor_id}/pipelines
openapi: 3.1.0
info:
  title: Datalab API
  version: 0.0.1
servers:
  - url: https://www.datalab.to
    description: Datalab API
security: []
paths:
  /api/v1/custom_pipelines/{processor_id}/pipelines:
    get:
      tags:
        - Custom Pipelines (Deprecated)
      summary: Get Pipelines Using Processor
      description: >-
        List pipelines (from the Pipeline table) that reference this custom
        processor

        in their steps JSON.
      operationId: >-
        get_pipelines_using_processor_api_v1_custom_pipelines__processor_id__pipelines_get
      parameters:
        - name: processor_id
          in: path
          required: true
          schema:
            type: string
            title: Processor Id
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
                $ref: '#/components/schemas/PipelinesUsingProcessorResponse'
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
    PipelinesUsingProcessorResponse:
      properties:
        pipelines:
          items:
            $ref: '#/components/schemas/PipelineReference'
          type: array
          title: Pipelines
      type: object
      title: PipelinesUsingProcessorResponse
      description: Response listing pipelines that use a given custom processor.
    HTTPValidationError:
      properties:
        detail:
          items:
            $ref: '#/components/schemas/ValidationError'
          type: array
          title: Detail
      type: object
      title: HTTPValidationError
    PipelineReference:
      properties:
        pipeline_id:
          type: string
          title: Pipeline Id
        name:
          anyOf:
            - type: string
            - type: 'null'
          title: Name
        created:
          anyOf:
            - type: string
              format: date-time
            - type: 'null'
          title: Created
        is_saved:
          type: boolean
          title: Is Saved
          default: true
      type: object
      required:
        - pipeline_id
      title: PipelineReference
      description: A pipeline that references a custom processor.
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
