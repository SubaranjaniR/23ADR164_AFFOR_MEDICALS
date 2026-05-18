# AffordMed Notifications Frontend

A Stage 2 frontend application for the AffordMed notification assignment built with Next.js, React, Material UI, Axios, and TypeScript.

## Features

- Responsive dashboard UI
- Notifications list with Type, Message, Timestamp, and relative time
- Pagination and limit selector
- Filter by notification type
- Search notifications with debounce
- Loading skeletons and error/empty states
- Refresh button
- Query params support for `limit`, `page`, and `notification_type`
- Client-side caching for better performance
- Sort by latest first and highest priority first

## Project Structure

- `src/app/` - Next.js app router layout and page
- `src/components/` - reusable UI components
- `src/services/` - Axios API service
- `src/hooks/` - custom hooks for notifications and UI state
- `src/utils/` - helper functions for dates and filtering
- `src/types/` - TypeScript interfaces and shared types

## Setup Instructions

```bash
cd frontend
npm install
npm run dev
```

Open the app on `http://localhost:3000`.

## Build and Run

```bash
npm run build
npm start
```

## Architecture Explanation

This application uses a component-driven architecture with clean separation between data fetching, state handling, and presentation.

- `useNotifications` handles data loading, caching, query parameters, and error/retry logic.
- `api.ts` encapsulates the Axios service and routes requests through a local Next.js proxy API.
- UI components are reusable and focused on single responsibilities.
- Material UI theme customization provides a consistent brand appearance.

- ## Notes
-
- - The external notifications API is now accessed through a local proxy route at `/api/notifications`.
- - This avoids browser CORS/network issues while preserving dynamic Axios fetching.
- - The app handles loading, error, empty, and refresh states gracefully.
- The dashboard is built to be responsive and accessible.

## Testing Checklist

- [ ] Load notifications successfully
- [ ] Display loading skeletons while fetching
- [ ] Show error state when API fails
- [ ] Show empty state when no notifications available
- [ ] Use pagination controls correctly
- [ ] Use limit selector correctly
- [ ] Filter by notification type
- [ ] Search notifications with debounce
- [ ] Reflect query params in URL
- [ ] Refresh data using button
- [ ] Sort by latest and highest priority

## Screenshot Guidance

Capture the following screens to demonstrate Stage 2 functionality:

- The main dashboard with notifications loaded
- Pagination controls in action
- Filter by notification type and search results
- Error state if the API is unreachable
- Empty state when filters return no notifications

## Deployment Notes

 - Build with `npm run build` and serve with `npm start`.
 - Ensure the host machine allows requests to the external notifications API.
 - If the external API requires authorization, configure the proxy to forward your auth header using `.env.local`:
 
 ```
 NOTIFICATIONS_API_URL=http://4.224.186.213/evaluation-service/notifications
 NOTIFICATIONS_API_AUTH=Bearer <YOUR_TOKEN_HERE>
 ```
 
 The proxy will forward `Authorization: <value>` to the external service. This fixes `401` errors when the external API requires an auth header.
- Deploy to Vercel or any static hosting that supports Next.js App Router.
