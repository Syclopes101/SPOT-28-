import { useState, useEffect, useCallback } from 'react';
import { StoreProvider } from './context/StoreContext';
import { AgeGateModal } from './components/AgeGateModal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VibeSynthesizer } from './components/VibeSynthesizer';
import { MenuShowcase } from './components/MenuShowcase';
import { StrainRouletteWheel } from './components/StrainRouletteWheel';
import { LoungeExperience } from './components/LoungeExperience';
import { LocationHoursSection } from './components/LocationHoursSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { StrainLabModal } from './components/StrainLabModal';
import { StashDrawer } from './components/StashDrawer';
import { OwnerStudioPage } from './components/OwnerStudioPage';
import { PdfPreviewPage } from './components/PdfPreviewPage';

const AGE_VERIFIED_STORAGE_KEY = 'dankery_age_verified_v1';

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
        <div className="dank-grain min-h-screen bg-[#0B0B0B] text-white">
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
            <LoungeExperience />
            <LocationHoursSection />
          </main>

          <Footer
            onOpenOwnerPortal={() => navigateTo('owner')}
            onOpenPdfPreview={() => navigateTo('pdf')}
          />

          <FloatingWhatsAppButton />
          <StrainLabModal />
          <StashDrawer />
        </div>
      )}
    </StoreProvider>
  );
}

export default App;
