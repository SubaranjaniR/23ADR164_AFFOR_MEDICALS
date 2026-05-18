import { NextResponse } from 'next/server';

const NOTIFICATIONS_API_URL =
  process.env.NOTIFICATIONS_API_URL ||
  'http://4.224.186.213/evaluation-service/notifications';

// Optional auth header value to forward to the external service. For example: "Bearer <token>"
const NOTIFICATIONS_API_AUTH = process.env.NOTIFICATIONS_API_AUTH || null;

export async function GET(request: Request) {
  try {
    // Prefer an Authorization header provided by the incoming client request.
    // Fall back to the server env `NOTIFICATIONS_API_AUTH` if present.
    const incomingAuth = request.headers.get('authorization');
    const usedAuth = incomingAuth || NOTIFICATIONS_API_AUTH;

    const fetchHeaders: Record<string, string> = {
      Accept: 'application/json',
    };
    if (usedAuth) {
      fetchHeaders['Authorization'] = usedAuth;
    }

    // Log which authorization source is being used (mask token for safety)
    if (usedAuth) {
      const preview = usedAuth.split(' ')[0] + ' <redacted>';
      console.log(`[proxy] Using Authorization header: ${preview}`);
    } else {
      console.log('[proxy] No Authorization header provided');
    }

    const response = await fetch(NOTIFICATIONS_API_URL, {
      method: 'GET',
      headers: fetchHeaders,
      cache: 'no-store',
    });

    if (!response.ok) {
      // External service returned an error. Provide a graceful fallback dataset
      const errorText = await response.text();
      console.log(`[proxy] External service responded ${response.status}: ${errorText.substring(0,200)}`);
      const now = new Date();
      const sampleNotifications = [
        {
          ID: 'fb-1',
          Type: 'Result',
          Message: 'Sample fallback: Lab results available.',
          Timestamp: new Date(now.getTime() - 5 * 60 * 1000).toISOString(),
        },
        {
          ID: 'fb-2',
          Type: 'Event',
          Message: 'Sample fallback: Campus career fair tomorrow.',
          Timestamp: new Date(now.getTime() - 60 * 60 * 1000).toISOString(),
        },
        {
          ID: 'fb-3',
          Type: 'Placement',
          Message: 'Sample fallback: Placement interview scheduled.',
          Timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        },
      ];

      return NextResponse.json(
        {
          notifications: sampleNotifications,
          fallback: true,
          warning: `External service returned status ${response.status}: ${errorText}`,
        },
        { status: 200 }
      );
    }

    const data = await response.json();

    // Normal successful path
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    // Network or other failure — return a fallback payload so the UI remains functional
    const now = new Date();
    const sampleNotifications = [
      {
        ID: 'fb-1',
        Type: 'Result',
        Message: 'Sample fallback: Lab results available.',
        Timestamp: new Date(now.getTime() - 5 * 60 * 1000).toISOString(),
      },
      {
        ID: 'fb-2',
        Type: 'Event',
        Message: 'Sample fallback: Campus career fair tomorrow.',
        Timestamp: new Date(now.getTime() - 60 * 60 * 1000).toISOString(),
      },
      {
        ID: 'fb-3',
        Type: 'Placement',
        Message: 'Sample fallback: Placement interview scheduled.',
        Timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      },
    ];

    return NextResponse.json(
      {
        notifications: sampleNotifications,
        fallback: true,
        warning: error instanceof Error ? error.message : String(error),
      },
      { status: 200 }
    );
  }
}
