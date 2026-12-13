
# Health

> This endpoint is used to check the health of the API.  Returns a JSON object with the key "status" set to "ok".



## OpenAPI

````yaml https://www.datalab.to/openapi.json get /api/v1/health
openapi: 3.1.0
info:
  title: Datalab API
  version: 0.0.1
servers:
  - url: https://www.datalab.to
    description: Datalab API
security: []
paths:
  /api/v1/health:
    get:
      summary: Health
      description: >-
        This endpoint is used to check the health of the API.  Returns a JSON
        object with the key "status" set to "ok".
      operationId: health_api_v1_health_get
      responses:
        '200':
          description: Successful Response
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/HealthResponse'
components:
  schemas:
    HealthResponse:
      properties:
        status:
          type: string
          title: Status
          description: >-
            The status of the service. Should be 'ok' if the service is running
            correctly.
      type: object
      required:
        - status
      title: HealthResponse

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.
