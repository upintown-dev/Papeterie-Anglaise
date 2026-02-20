'use client';

type ProductsEmptyStateProps = {
  /** True when a category is selected but has no products */
  hasCategoryFilter: boolean;
  /** Category name when filtering (for personalized message) */
  categoryName?: string;
};

export function ProductsEmptyState({
  hasCategoryFilter,
  categoryName,
}: ProductsEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
      <div className="max-w-md mx-auto space-y-8">
        {/* Icon */}
        <div
          className="w-16 h-16 mx-auto rounded-full bg-zinc-100 flex items-center justify-center"
          aria-hidden
        >
          <svg
            className="w-8 h-8 text-zinc-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        </div>

        {/* Message */}
        <div className="space-y-3">
          <h2 className="text-xl font-serif font-medium text-zinc-800 tracking-wide">
            {hasCategoryFilter ? (
              <>
                Aucun produit
                {categoryName && (
                  <span className="block text-zinc-500 font-normal mt-1">
                    dans &ldquo;{categoryName}&rdquo;
                  </span>
                )}
              </>
            ) : (
              'Votre collection est en préparation'
            )}
          </h2>

          <p className="text-sm text-zinc-400 leading-relaxed">
            {hasCategoryFilter
              ? 'Cette catégorie sera bientôt enrichie. Explorez nos autres collections ci-dessus.'
              : 'Les produits de Papeterie Anglaise arrivent très prochainement.'}
          </p>
        </div>

        {/* Decorative line */}
        <div className="h-px w-12 bg-zinc-200 mx-auto" />
      </div>
    </div>
  );
}
