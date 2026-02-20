'use client';

import Link from 'next/link';

const serviceCategories = [
  {
    index: '01',
    label: 'Cérémonies & Événements',
    descriptors:
      'Faire-part · Invitations · Livrets de messe · Menus · Souvenir de communion',
  },
  {
    index: '02',
    label: 'Correspondance',
    descriptors: "Cartes · Remerciements · Compliments · Cartons d'œuvre",
  },
  {
    index: '03',
    label: 'Professionnel',
    descriptors: 'Cartes de visite · Entêtes de lettre & enveloppes',
  },
];

export function ServiceDropdown() {
  return (
    <div className="flex">
      {/* Left — indexed categories */}
      <div className="flex-1 min-w-0 flex flex-col py-7 px-10">
        <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-3 shrink-0">
          Nos services
        </p>

        <ul className="flex flex-col divide-y divide-zinc-100">
          {serviceCategories.map((cat) => (
            <li key={cat.label}>
              <Link
                href="/services"
                className="group flex items-center gap-6 py-5"
              >
                {/* Label + descriptors */}
                <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                  <span className="font-serif text-[1.15rem] leading-none tracking-tight text-zinc-800 group-hover:text-black transition-colors duration-200">
                    {cat.label}
                  </span>
                  <span className="text-[11px] text-zinc-400 leading-none truncate">
                    {cat.descriptors}
                  </span>
                </div>

                {/* Arrow */}
                <svg
                  className="w-3.5 h-3.5 shrink-0 text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 17L17 7M17 7H7M17 7v10"
                  />
                </svg>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-zinc-400 hover:text-zinc-800 transition-colors duration-200 mt-5 group shrink-0"
        >
          Découvrir tous nos services
          <svg
            className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform duration-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 17L17 7M17 7H7M17 7v10"
            />
          </svg>
        </Link>
      </div>

      {/* Right — editorial panel */}
      <div className="w-[40%] shrink-0 flex flex-col justify-between p-10 bg-zinc-50 border-l border-zinc-100">
        <div className="flex flex-col gap-4">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400">
            Savoir-faire
          </p>
          <p className="font-serif text-2xl text-black leading-snug tracking-tight">
            Impressions artisanales sur papiers d&apos;exception
          </p>
        </div>
        <p className="text-sm text-zinc-500 leading-relaxed italic">
          &ldquo;Chaque commande est façonnée avec soin, du choix du papier à la
          finition.&rdquo;
        </p>
      </div>
    </div>
  );
}
