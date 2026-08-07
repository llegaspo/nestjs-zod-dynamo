export async function apiRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });
  const text = await response.text();
  const contentType = response.headers.get('content-type') ?? '';
  let payload: unknown = null;

  if (text && contentType.includes('application/json')) {
    try {
      payload = JSON.parse(text) as unknown;
    } catch (e) {
      console.log(e);
      payload = null;
    }
  } else if (text) {
    payload = text;
  }

  if (!response.ok) {
    const message =
      payload && typeof payload === 'object' && 'message' in payload
        ? Array.isArray(payload.message)
          ? payload.message
              .map((item) =>
                item && typeof item === 'object' && 'message' in item
                  ? String(item.message)
                  : String(item),
              )
              .join(', ')
          : String(payload.message)
        : typeof payload === 'string' && !payload.trimStart().startsWith('<')
          ? payload
          : `Request failed with status ${response.status}.`;
    throw new Error(message);
  }

  return payload as T;
}
