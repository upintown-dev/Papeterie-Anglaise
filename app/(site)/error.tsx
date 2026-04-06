'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center gap-6 px-6">
      <h1 className="font-serif text-3xl text-zinc-900">
        Une erreur est survenue
      </h1>
      <p className="text-zinc-500 text-sm">{error.message}</p>
      <button
        onClick={reset}
        className="text-sm underline text-zinc-700 hover:text-primary transition-colors duration-200"
      >
        Réessayer
      </button>
    </main>
  );
}
