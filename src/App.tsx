import { useEffect, useRef, useState } from 'react';
import type { CategorySlug } from './config/brandAssets';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { WhatsAppOrderDrawer } from './components/order/WhatsAppOrderDrawer';
import { OrderProvider } from './context/OrderContext';
import { initIntro } from './intro';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CustomizePage } from './pages/CustomizePage';
import { HomePage } from './pages/HomePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ShopPage } from './pages/ShopPage';
import { RouterProvider, useRouter } from './router/RouterContext';

function isPrepaintIntroActive(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  return document.documentElement.classList.contains('intro-active');
}

const CATEGORY_STORAGE_KEY = 'prana_selected_category_v1';

function readInitialCategory(): CategorySlug {
  if (typeof window === 'undefined') {
    return 'all';
  }
  try {
    const saved = window.sessionStorage.getItem(CATEGORY_STORAGE_KEY);
    if (saved === 'bracelets' || saved === 'chains' || saved === 'rings' || saved === 'all') {
      return saved;
    }
  } catch {
    // Ignore storage restriction cleanly
  }
  return 'all';
}

function PranaShell() {
  const { currentPath } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>(
    () => readInitialCategory(),
  );

  const handleSelectCategory = (category: CategorySlug) => {
    setSelectedCategory(category);
    try {
      window.sessionStorage.setItem(CATEGORY_STORAGE_KEY, category);
    } catch {
      // Ignore storage restriction cleanly
    }
  };

  const [logoLanded, setLogoLanded] = useState<boolean>(
    () => !isPrepaintIntroActive(),
  );
  const [wordmarkRevealed, setWordmarkRevealed] = useState<boolean>(
    () => !isPrepaintIntroActive(),
  );

  const navbarLogoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleRevealing = () => {
      setWordmarkRevealed(true);
    };

    const handleArriving = () => {
      setWordmarkRevealed(true);
      setLogoLanded(true);
    };

    const handleComplete = () => {
      setWordmarkRevealed(true);
      setLogoLanded(true);
    };

    window.addEventListener('prana:intro-revealing', handleRevealing);
    window.addEventListener('prana:intro-arriving', handleArriving);
    window.addEventListener('prana:intro-complete', handleComplete);

    const cleanupIntro = initIntro(navbarLogoRef.current);

    return () => {
      window.removeEventListener('prana:intro-revealing', handleRevealing);
      window.removeEventListener('prana:intro-arriving', handleArriving);
      window.removeEventListener('prana:intro-complete', handleComplete);
      cleanupIntro();
    };
  }, []);

  const renderPage = () => {
    switch (currentPath) {
      case '/shop':
        return (
          <ShopPage
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />
        );
      case '/customize':
        return <CustomizePage />;
      case '/about':
        return <AboutPage />;
      case '/reviews':
        return <ReviewsPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onSelectCategory={handleSelectCategory} />;
    }
  };

  return (
    <div className="prana-atmosphere relative min-h-screen flex flex-col">
      <Navbar
        navbarLogoRef={navbarLogoRef}
        logoLanded={logoLanded}
        visible={wordmarkRevealed}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onSelectCategory={handleSelectCategory} />

      <WhatsAppOrderDrawer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <OrderProvider>
        <PranaShell />
      </OrderProvider>
    </RouterProvider>
  );
}
