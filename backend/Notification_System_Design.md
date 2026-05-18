# Stage 1

## Notification System Design

This document describes the backend design and algorithm for the AffordMed Stage 1 notification service.

### Goals

- Build a production-quality backend in Node.js and TypeScript.
- Fetch notifications from an external API.
- Rank notifications by type and recency.
- Return only the top 10 notifications.
- Keep the architecture clean and easy to maintain.
- Add request logging and error handling middleware.

## Architecture

### Layers

- `src/config/`
  - Environment configuration and defaults.
- `src/routes/`
  - Defines endpoint paths for `/notifications/top` and `/health`.
- `src/controllers/`
  - Handles HTTP request/response behavior.
- `src/services/`
  - Contains business logic and orchestrates notification retrieval and ranking.
- `src/utils/`
  - Implements priority scoring, API integration, and shared types.
- `src/middleware/`
  - Provides cross-cutting concerns such as logging, async error wrapping, and centralized error handling.

### Clean Architecture Principles

- Controllers stay thin and only manage request/response.
- Services encapsulate the core domain logic.
- Utilities contain reusable functions and types.
- Middleware isolates HTTP concerns from business logic.

## Priority Algorithm

Priority is determined by combining two factors:

1. **Type weight**
   - `Result` = 3
   - `Event` = 2
   - `Placement` = 1
2. **Recency score**
   - Calculated based on the notification `Timestamp`.
   - Newer notifications score higher.
   - The score scales linearly over a 7-day window.

### Scoring Formula

```text
score = typeWeight + recencyScore
```

The algorithm sorts notifications by:

1. Descending score.
2. Descending timestamp when scores tie.

Only the top 10 notifications are returned.

### Why this algorithm?

- It respects the required priority order: `Result > Event > Placement`.
- It also rewards newer notifications.
- It is simple, reproducible, and easy to extend.

## Logging Middleware

The request logger records:

- request method
- request URL
- response status code
- response time (ms)
- timestamp

This middleware runs before routes and logs when the response finishes.

## Error Handling

- All asynchronous controller functions are wrapped with `asyncHandler`.
- Any thrown error is passed to centralized `errorHandler` middleware.
- The error handler returns a consistent JSON payload.
- If the external API fails, the service logs the failure and returns an empty list instead of crashing.

## External API Failure Handling

The backend fetches notifications from the external service and validates the payload.
If the request fails or the payload is invalid, the service returns `[]` as a safe fallback.

Known behavior during local testing:

- The external notifications service returned `401 Unauthorized`.
- The backend handles this gracefully, so the API stays available.

## Sample Response

```json
{
  "notifications": [
    {
      "ID": "123",
      "Type": "Result",
      "Message": "Lab results are available.",
      "Timestamp": "2026-05-18T10:15:00.000Z"
    }
  ]
}
```

## How to run

1. `cd backend`
2. `npm install`
3. `copy .env.example .env`
4. `npm run dev`

## Conclusion

This Stage 1 backend is designed to satisfy the notification priority inbox requirement with a maintainable, interview-ready architecture. The implementation is backend-only, as Stage 1 does not require a frontend, and it is built to continue working even if the external API temporarily fails.
