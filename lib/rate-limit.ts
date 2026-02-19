const bucket = new Map<string, { count: number; expiresAt: number }>();

export function checkRateLimit(key: string, limit = 15, windowMs = 60000) {
  const now = Date.now();
  const current = bucket.get(key);

  if (!current || now > current.expiresAt) {
    bucket.set(key, { count: 1, expiresAt: now + windowMs });
    return true;
  }

  if (current.count >= limit) {
    return false;
  }

  current.count += 1;
  bucket.set(key, current);
  return true;
}
