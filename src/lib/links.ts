import { randomBytes } from 'node:crypto';
const TTL = 24 * 60 * 60 * 1000;
const LIMIT = 10000;
type Entry = { url: string; expiresAt: number };
const g = globalThis as typeof globalThis & { shortLinkStore?: Map<string, Entry>; shortLinkTimer?: ReturnType<typeof setInterval> };
const links = g.shortLinkStore ??= new Map<string, Entry>();
function sweep() {
  const now = Date.now();
  for (const [slug, entry] of links) if (entry.expiresAt <= now) links.delete(slug);
}
if (!g.shortLinkTimer) {
  g.shortLinkTimer = setInterval(sweep, 60000);
  g.shortLinkTimer.unref();
}
export function createLink(url: string) {
  sweep();
  if (links.size >= LIMIT) return null;
  let slug: string;
  do { slug = randomBytes(6).toString('base64url'); } while (links.has(slug));
  const expiresAt = Date.now() + TTL;
  links.set(slug, { url, expiresAt });
  return { slug, expiresAt };
}
export function getLink(slug: string) {
  const entry = links.get(slug);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) { links.delete(slug); return null; }
  return entry;
}
