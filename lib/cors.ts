export function isOriginAllowed(origin: string | undefined): boolean {
  const allowed = process.env.ALLOWED_ORIGINS ?? '*';
  if (allowed === '*') return true;
  const parts = allowed.split(',').map((p) => p.trim());
  if (!origin) return false;
  return parts.includes(origin);
}

export function corsHeaders(origin: string | undefined) {
  if (isOriginAllowed(origin)) {
    return {
      'Access-Control-Allow-Origin': origin ?? '*',
      'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    } as Record<string, string>;
  }
  return {} as Record<string, string>;
}
