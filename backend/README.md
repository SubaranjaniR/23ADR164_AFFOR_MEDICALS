# AffordMed Notifications Backend

A Stage 1 backend service for the AffordMed notification assignment, built with Node.js, Express, and TypeScript.

## Project Structure

- `src/`
  - `config/` - environment and runtime configuration.
  - `controllers/` - request handlers.
  - `routes/` - route definitions.
  - `services/` - business logic and external API integration.
  - `middleware/` - Express middleware for logging, async handling, and error management.
  - `utils/` - helper utilities for priority scoring and API validation.

## Setup Instructions

1. Navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file from the example:

```bash
copy .env.example .env
```

4. Run in development mode:

```bash
npm run dev
```

5. Build for production:

```bash
npm run build
```

6. Start the production server:

```bash
npm start
```

## API Endpoints

- `GET /notifications/top` - Returns the top 10 notifications ranked by dynamic priority.
- `GET /health` - Returns a simple health check payload.

## Architecture Overview

This backend follows a clean architecture style by separating concerns:

- `controllers` handle request/response logic.
- `services` perform business logic and orchestrate external API calls.
- `routes` define the HTTP contract.
- `middleware` handles cross-cutting concerns like logging and errors.
- `utils` contains reusable helpers for priority calculation and validation.

## Priority Algorithm

Notifications are ranked using a combined score of:

- `typeWeight` (highest priority for `Result`, medium for `Event`, lowest for `Placement`)
- `recencyScore` (more recent notifications score higher)

The final score is computed as:

```text
score = typeWeight + recencyScore
```

Notifications are sorted descending by score and timestamp, and only the top 10 are returned.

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

## Error Handling

- Request logging includes method, URL, status code, response time, and timestamp.
- The service uses error handling middleware to return consistent JSON errors.
- If the external notifications API fails, the endpoint falls back to an empty notification list and logs the failure.

## Design Document

A detailed design document for Stage 1 is included in `Notification_System_Design.md`.
