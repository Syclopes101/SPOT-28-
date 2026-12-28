import { useState, useEffect, useCallback } from 'react';
import { StoreProvider } from './context/StoreContext';
import { AgeGateModal } from './components/AgeGateModal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VibeSynthesizer } from './components/VibeSynthesizer';
import { MenuShowcase } from './components/MenuShowcase';
import { StrainRouletteWheel } from './components/StrainRouletteWheel';
import { ExperienceSection } from './components/ExperienceSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { TerpeneInspectorModal } from './components/TerpeneInspectorModal';
import { StashBagDrawer } from './components/StashBagDrawer';
import { OwnerStudioPage } from './components/OwnerStudioPage';
import { PdfPreviewPage } from './components/PdfPreviewPage';

const AGE_VERIFIED_STORAGE_KEY = 'spot28_age_verified_v1';

type AppRoute = 'store' | 'owner' | 'pdf';

function resolveRouteFromLocation(): AppRoute {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path === '/owner' || path === '/admin' || hash === '#/owner') {
    return 'owner';
  }
  if (path === '/pdf-preview' || path === '/pdf' || hash === '#/pdf-preview') {
    return 'pdf';
  }
  return 'store';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(resolveRouteFromLocation);

  const [ageVerified, setAgeVerified] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(AGE_VERIFIED_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((nextRoute: AppRoute) => {
    const nextPath =
      nextRoute === 'owner'
        ? '/owner'
        : nextRoute === 'pdf'
          ? '/pdf-preview'
          : '/';
    window.history.pushState({}, '', nextPath);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (route === 'store' && !ageVerified) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [ageVerified, route]);

  const handleAgeVerify = () => {
    try {
      window.localStorage.setItem(AGE_VERIFIED_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    setAgeVerified(true);
  };

  return (
    <StoreProvider>
      {route === 'owner' ? (
        <OwnerStudioPage
          onBackToStore={() => navigateTo('store')}
          onOpenPdfPreview={() => navigateTo('pdf')}
        />
      ) : route === 'pdf' ? (
        <PdfPreviewPage
          onBackToStore={() => navigateTo('store')}
          onOpenOwnerPortal={() => navigateTo('owner')}
        />
      ) : (
        <div className="min-h-screen bg-[#050705] text-[#F7FAF7]">
          {!ageVerified && <AgeGateModal onVerify={handleAgeVerify} />}

          <Navbar
            onOpenOwnerPortal={() => navigateTo('owner')}
            onOpenPdfPreview={() => navigateTo('pdf')}
          />

          <main>
            <HeroSection onOpenPdfPreview={() => navigateTo('pdf')} />
            <VibeSynthesizer />
            <MenuShowcase onOpenPdfPreview={() => navigateTo('pdf')} />
            <StrainRouletteWheel />
            <ExperienceSection />
            <LocationSection />
          </main>

          <Footer
            onOpenOwnerPortal={() => navigateTo('owner')}
            onOpenPdfPreview={() => navigateTo('pdf')}
          />

          {/* Interactive Modals & Drawers */}
          <TerpeneInspectorModal />
          <StashBagDrawer />
        </div>
      )}
    </StoreProvider>
  );
}

export default App;
