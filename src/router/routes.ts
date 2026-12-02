export type AppRoutePath = '/' | '/shop' | '/customize' | '/about' | '/reviews' | '/contact';

export interface NavItemConfig {
  id: 'home' | 'shop' | 'customize' | 'about' | 'reviews' | 'contact';
  label: string;
  href: string;
  targetPath: AppRoutePath;
  scrollTargetId?: string;
}

export interface ResolvedRoute {
  path: AppRoutePath;
  scrollTargetId: string | null;
}

export const ROUTE_HTML_FILES: Record<AppRoutePath, string> = {
  '/': 'index.html',
  '/shop': 'shop.html',
  '/customize': 'customize.html',
  '/about': 'about.html',
  '/reviews': 'reviews.html',
  '/contact': 'contact.html',
};

export function getHtmlFilename(path: AppRoutePath): string {
  return ROUTE_HTML_FILES[path] ?? 'index.html';
}

export const PRIMARY_NAV_ITEMS: readonly NavItemConfig[] = [
  { id: 'home', label: 'Home', href: 'index.html', targetPath: '/' },
  { id: 'shop', label: 'Shop', href: 'shop.html', targetPath: '/shop' },
  { id: 'customize', label: 'Customize', href: 'customize.html', targetPath: '/customize' },
  { id: 'about', label: 'About Us', href: 'about.html', targetPath: '/about' },
  { id: 'reviews', label: 'Reviews', href: 'reviews.html', targetPath: '/reviews' },
  { id: 'contact', label: 'Contact', href: 'contact.html', targetPath: '/contact' },
] as const;

const VALID_ROUTES = new Set<AppRoutePath>([
  '/',
  '/shop',
  '/customize',
  '/about',
  '/reviews',
  '/contact',
]);

const SUBPATH_ROUTES: readonly AppRoutePath[] = [
  '/shop',
  '/customize',
  '/about',
  '/reviews',
  '/contact',
];

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  const normalizedSlashes = pathname.replace(/\\/g, '/').trim().replace(/\/+$/, '');
  const withoutHtml = normalizedSlashes.replace(/\.html$/i, '');
  const finalPath = withoutHtml === '/index' || withoutHtml.endsWith('/index')
    ? withoutHtml.slice(0, -'/index'.length) || '/'
    : withoutHtml;
  if (!finalPath || finalPath === '/') {
    return '/';
  }
  return finalPath.startsWith('/') ? finalPath.toLowerCase() : `/${finalPath.toLowerCase()}`;
}

function matchPathOrSubpath(normalized: string): AppRoutePath | null {
  if (VALID_ROUTES.has(normalized as AppRoutePath)) {
    return normalized as AppRoutePath;
  }
  for (const route of SUBPATH_ROUTES) {
    if (normalized.endsWith(route)) {
      return route;
    }
  }
  return null;
}

/**
 * Resolves an incoming pathname, hash, and optional explicit HTML page hint
 * (from `<div id="root" data-page="...">`) into a valid application route.
 * Supports separate static `.html` pages (`shop.html`, `customize.html`, etc.),
 * GitHub Pages subpaths (`/repo/shop.html`), and hash routes (`#/shop`).
 */
export function resolveRoute(
  pathname: string,
  hash = '',
  pageHint?: string | null,
): ResolvedRoute {
  const rawHash = hash.replace(/^#/, '').trim();

  if (rawHash.startsWith('/')) {
    const [hashRoutePart, hashSectionPart] = rawHash.split('#');
    const normalizedHashRoute = normalizePathname(hashRoutePart);
    const matchedHash = matchPathOrSubpath(normalizedHashRoute);
    const section = hashSectionPart?.trim() || null;

    if (matchedHash) {
      return {
        path: matchedHash,
        scrollTargetId: section,
      };
    }
    return { path: '/', scrollTargetId: null };
  }

  const normalized = normalizePathname(pathname);
  const matched = matchPathOrSubpath(normalized);
  const cleanHash = rawHash || null;

  if (matched) {
    return {
      path: matched,
      scrollTargetId: cleanHash,
    };
  }

  if (pageHint) {
    const hintMatched = matchPathOrSubpath(normalizePathname(pageHint));
    if (hintMatched) {
      return {
        path: hintMatched,
        scrollTargetId: cleanHash,
      };
    }
  }

  return { path: '/', scrollTargetId: cleanHash };
}
