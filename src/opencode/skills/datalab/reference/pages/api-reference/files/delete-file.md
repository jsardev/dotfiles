
# Delete File

> Delete an uploaded file.

Removes the file from both storage and the database.



## OpenAPI

````yaml https://www.datalab.to/openapi.json delete /api/v1/files/{file_id}
openapi: 3.1.0
info:
  title: Datalab API
  version: 0.0.1
servers:
  - url: https://www.datalab.to
    description: Datalab API
security: []
paths:
  /api/v1/files/{file_id}:
    delete:
      tags:
        - files
      summary: Delete File
      description: |-
        Delete an uploaded file.

        Removes the file from both storage and the database.
      operationId: delete_file_api_v1_files__file_id__delete
      parameters:
        - name: file_id
          in: path
          required: true
          schema:
            type: integer
            title: File Id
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
                $ref: '#/components/schemas/DeleteFileResponse'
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
    DeleteFileResponse:
      properties:
        success:
          type: boolean
          title: Success
          description: Whether the deletion was successful
          default: true
        message:
          type: string
          title: Message
          description: Confirmation message
      type: object
      required:
        - message
      title: DeleteFileResponse
      description: Response after deleting a file.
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
