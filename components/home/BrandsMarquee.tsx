import Image from 'next/image';

const brands = [
  { src: '/brands/bomoart.svg', alt: 'Bomoart' },
  { src: '/brands/Caran_dache.svg', alt: "Caran d'Ache" },
  { src: '/brands/Faber_castell.svg', alt: 'Faber-Castell' },
  { src: '/brands/idLasGdakf_1772110303334.svg', alt: 'Marque partenaire' },
  { src: '/brands/mignon.svg', alt: 'Mignon' },
  { src: '/brands/parker.svg', alt: 'Parker' },
];

// On double la liste pour permettre une boucle infinie sans saut
const track = [...brands, ...brands];

export function BrandsMarquee() {
  return (
    <div
      className="w-full overflow-hidden py-10 select-none"
      style={{
        // Masque de fondu sur les côtés
        maskImage:
          'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        // Stabilise le rendu sur certains navigateurs mobiles
        perspective: '1000px',
      }}
    >
      <div
        className="flex w-max animate-marquee transform-gpu will-change-transform"
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        {track.map((brand, i) => (
          <div
            key={`${brand.alt}-${i}`}
            className="group flex shrink-0 items-center justify-center px-10 cursor-pointer"
          >
            <Image
              src={brand.src}
              alt={brand.alt}
              height={28}
              width={120}
              // 'priority' sur les premières images pour éviter le "layout shift" au chargement
              priority={i < brands.length}
              unoptimized
              style={{
                width: 'auto',
                height: '28px',
                // On s'assure que l'image elle-même ne clignote pas lors du scale
                backfaceVisibility: 'hidden',
              }}
              className="opacity-35 grayscale transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
