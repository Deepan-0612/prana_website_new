import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { getHtmlFilename, resolveRoute, type AppRoutePath } from './routes';

interface NavigateOptions {
  scrollTargetId?: string | null;
}

interface RouterContextValue {
  currentPath: AppRoutePath;
  activeSection: string | null;
  navigate: (path: AppRoutePath, options?: NavigateOptions) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function getRootPageHint(): string | null {
  if (typeof document === 'undefined') {
    return null;
  }
  return document.getElementById('root')?.getAttribute('data-page') ?? null;
}

function scrollToSectionById(sectionId: string): boolean {
  const target = document.getElementById(sectionId);
  if (!target) {
    return false;
  }
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const initial = resolveRoute(
    window.location.pathname,
    window.location.hash,
    getRootPageHint(),
  );
  const [currentPath, setCurrentPath] = useState<AppRoutePath>(initial.path);
  const [activeSection, setActiveSection] = useState<string | null>(initial.scrollTargetId);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(initial.scrollTargetId);

  const navigate = useCallback(
    (path: AppRoutePath, options?: NavigateOptions) => {
      const scrollTargetId = options?.scrollTargetId ?? null;

      if (path === currentPath) {
        setActiveSection(scrollTargetId);
        if (scrollTargetId) {
          const nextHash = `#${scrollTargetId}`;
          if (window.location.hash !== nextHash) {
            try {
              window.location.hash = nextHash;
            } catch {
              // Ignore restricted hash errors
            }
          }
          if (scrollToSectionById(scrollTargetId)) {
            setPendingScrollId(null);
          } else {
            setPendingScrollId(scrollTargetId);
          }
        } else {
          setPendingScrollId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      // Navigate directly to the separate static HTML page for that route
      const targetFile = getHtmlFilename(path);
      const targetUrl = scrollTargetId ? `${targetFile}#${scrollTargetId}` : targetFile;
      window.location.assign(targetUrl);
    },
    [currentPath],
  );

  useEffect(() => {
    if (!pendingScrollId) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      scrollToSectionById(pendingScrollId);
      setPendingScrollId(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [currentPath, pendingScrollId]);

  useEffect(() => {
    const handleLocationSync = () => {
      const resolved = resolveRoute(
        window.location.pathname,
        window.location.hash,
        getRootPageHint(),
      );
      setCurrentPath(resolved.path);
      setActiveSection(resolved.scrollTargetId);
      if (resolved.scrollTargetId) {
        setPendingScrollId(resolved.scrollTargetId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', handleLocationSync);
    window.addEventListener('hashchange', handleLocationSync);
    return () => {
      window.removeEventListener('popstate', handleLocationSync);
      window.removeEventListener('hashchange', handleLocationSync);
    };
  }, []);

  useEffect(() => {
    if (currentPath !== '/') {
      return;
    }
    const handleScroll = () => {
      const collectionEl = document.getElementById('collection');
      if (!collectionEl) {
        return;
      }
      const rect = collectionEl.getBoundingClientRect();
      const inCollectionBand = rect.top <= 180 && rect.bottom >= 180;
      setActiveSection((prev) => {
        if (inCollectionBand) {
          return prev === 'collection' ? prev : 'collection';
        }
        return prev === null ? prev : null;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPath]);

  return (
    <RouterContext.Provider value={{ currentPath, activeSection, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
