'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

type ConsentState = 'accepted' | 'rejected' | null;

interface CookieConsentContextType {
  consent: ConsentState;
  accept: () => void;
  reject: () => void;
  mounted: boolean;
}

const CookieConsentContext = createContext<CookieConsentContextType>({
  consent: null,
  accept: () => {},
  reject: () => {},
  mounted: false,
});

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState>(null);
  const [mounted, setMounted] = useState(false);

  // Reading localStorage must happen after hydration to avoid server/client
  // mismatch (ContactInfo renders Google Maps vs OSM based on consent).
  // This is the standard Next.js pattern for deferring client-only state.
  useEffect(() => {
    const stored = localStorage.getItem('cookie-consent') as ConsentState;
    if (stored === 'accepted' || stored === 'rejected') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConsent(stored);
    }
    setMounted(true);
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setConsent('accepted');
  };

  const reject = () => {
    localStorage.setItem('cookie-consent', 'rejected');
    setConsent('rejected');
  };

  return (
    <CookieConsentContext.Provider value={{ consent, accept, reject, mounted }}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export const useCookieConsent = () => useContext(CookieConsentContext);
