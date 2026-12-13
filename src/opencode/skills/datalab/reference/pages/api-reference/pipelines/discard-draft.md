
# Discard Draft

> Discard draft changes and reset Pipeline.steps to a published version's steps.



## OpenAPI

````yaml https://www.datalab.to/openapi.json post /api/v1/pipelines/{pipeline_id}/discard
openapi: 3.1.0
info:
  title: Datalab API
  version: 0.0.1
servers:
  - url: https://www.datalab.to
    description: Datalab API
security: []
paths:
  /api/v1/pipelines/{pipeline_id}/discard:
    post:
      tags:
        - pipelines
      summary: Discard Draft
      description: >-
        Discard draft changes and reset Pipeline.steps to a published version's
        steps.
      operationId: discard_draft_api_v1_pipelines__pipeline_id__discard_post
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
              $ref: '#/components/schemas/DiscardDraftRequest'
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
    DiscardDraftRequest:
      properties:
        version:
          anyOf:
            - type: integer
              minimum: 1
            - type: 'null'
          title: Version
          description: >-
            Version whose steps replace the draft's. It also becomes the active
            version, which runs that don't pin a version use. If omitted, the
            draft is reset to the active version, which stays active.
      type: object
      title: DiscardDraftRequest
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
