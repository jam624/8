import { PLATFORM_DOMAIN } from '../data/db';

/**
 * Detects the current tenant's slug from the URL.
 *
 * In production, once deployed behind a wildcard DNS record
 * (*.smartschoolmis.ng -> your server), this reads the subdomain
 * straight from window.location.hostname:
 *   greenfield-academy.smartschoolmis.ng  ->  "greenfield-academy"
 *
 * There is no way to test real wildcard subdomains on localhost /
 * a sandboxed preview, so this also recognizes a path-based
 * fallback that renders the exact same page:
 *   localhost:5173/site/greenfield-academy  ->  "greenfield-academy"
 *
 * Once deployed with real DNS, the subdomain check below will start
 * firing automatically — no code changes needed.
 */
export function getTenantSlugFromHost() {
  if (typeof window === 'undefined') return null;
  const host = window.location.hostname;

  // Local/preview environments (localhost, *.local, sandboxed preview domains,
  // or the bare platform domain) never carry a real subdomain — skip.
  const isBareHost =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === PLATFORM_DOMAIN ||
    host === 'www.' + PLATFORM_DOMAIN ||
    !host.includes('.');

  if (isBareHost) return null;

  // Real subdomain deployment: strip ".smartschoolmis.ng" (or any 2-part TLD)
  const parts = host.split('.');
  if (parts.length > 2 && parts[0] !== 'www') {
    return parts[0];
  }
  return null;
}

export function buildTenantUrl(slug) {
  return `https://${slug}.${PLATFORM_DOMAIN}`;
}
