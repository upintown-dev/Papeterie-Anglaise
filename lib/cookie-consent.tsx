'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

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
  const [consent, setConsent] = useState<ConsentState>(() => {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem('cookie-consent') as ConsentState;
    return stored === 'accepted' || stored === 'rejected' ? stored : null;
  });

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
