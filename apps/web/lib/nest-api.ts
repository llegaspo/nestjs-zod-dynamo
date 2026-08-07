const DEFAULT_NEST_API_URL = 'http://localhost:3000';

export async function proxyToNest(request: Request, pathname: string) {
  try {
    const body = 'GET' === request.method ? undefined : await request.text();
    const response = await fetch(`${DEFAULT_NEST_API_URL}${pathname}`, {
      method: request.method,
      body: body || undefined,
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
    });
    const responseBody = await response.text();

    return new Response(responseBody || null, {
      status: response.status,
      statusText: response.statusText,
      headers: {
        'Content-Type':
          response.headers.get('content-type') ?? 'application/json',
      },
    });
  } catch {
    return Response.json(
      {
        message: 'The Next.js server could not reach the NestJS API.',
      },
      { status: 502 },
    );
  }
}
