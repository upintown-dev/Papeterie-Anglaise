'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

type ConsentState = 'accepted' | 'rejected' | null;

interface CookieConsentContextType {
  consent: ConsentState;
  accept: () => void;
  reject: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextType>({
  consent: null,
  accept: () => {},
  reject: () => {},
});

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState>(null);

  useEffect(() => {
    const stored = localStorage.getItem('cookie-consent') as ConsentState;
    if (stored === 'accepted' || stored === 'rejected') {
      setConsent(stored);
    }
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
    <CookieConsentContext.Provider value={{ consent, accept, reject }}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export const useCookieConsent = () => useContext(CookieConsentContext);
