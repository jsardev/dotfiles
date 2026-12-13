
# Set Active Pipeline Version

> Set the active version of a custom processor.
Changes the active_version pointer to any existing version.



## OpenAPI

````yaml https://www.datalab.to/openapi.json post /api/v1/custom_pipelines/{processor_id}/set_active
openapi: 3.1.0
info:
  title: Datalab API
  version: 0.0.1
servers:
  - url: https://www.datalab.to
    description: Datalab API
security: []
paths:
  /api/v1/custom_pipelines/{processor_id}/set_active:
    post:
      tags:
        - Custom Pipelines (Deprecated)
      summary: Set Active Pipeline Version
      description: |-
        Set the active version of a custom processor.
        Changes the active_version pointer to any existing version.
      operationId: >-
        set_active_pipeline_version_api_v1_custom_pipelines__processor_id__set_active_post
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
      requestBody:
        required: true
        content:
          application/x-www-form-urlencoded:
            schema:
              $ref: >-
                #/components/schemas/Body_set_active_pipeline_version_api_v1_custom_pipelines__processor_id__set_active_post
      responses:
        '200':
          description: Successful Response
          content:
            application/json:
              schema: {}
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
    Body_set_active_pipeline_version_api_v1_custom_pipelines__processor_id__set_active_post:
      properties:
        version:
          type: integer
          title: Version
          description: Version number to set as active
      type: object
      required:
        - version
      title: >-
        Body_set_active_pipeline_version_api_v1_custom_pipelines__processor_id__set_active_post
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
