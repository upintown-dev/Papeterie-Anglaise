'use client';

export default function PayloadError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: '1rem',
        fontFamily: 'sans-serif',
        color: '#1a1a1a',
      }}
    >
      <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>
        Une erreur est survenue
      </h1>
      <p style={{ color: '#666', fontSize: '0.875rem' }}>
        {error.message ||
          "Une erreur inattendue s'est produite dans l'administration."}
      </p>
      <button
        onClick={reset}
        style={{
          padding: '0.5rem 1.25rem',
          background: '#1a1a1a',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
          fontSize: '0.875rem',
        }}
      >
        Réessayer
      </button>
    </div>
  );
}
