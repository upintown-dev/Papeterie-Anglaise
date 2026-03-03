import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mentions Légales',
  description:
    'Mentions légales du site papeterieanglaise.be — Papeterie Anglaise, Woluwe-Saint-Lambert, Bruxelles.',
  robots: { index: false, follow: false },
};

const LAST_UPDATE = '3 mars 2026';

// ⚠️  Remplacer [HÉBERGEUR] par les informations réelles de votre hébergeur
//     (nom, adresse, téléphone, site web) avant la mise en production.
const HEBERGEUR = {
  nom: '[Nom de l'hébergeur]',
  adresse: '[Adresse de l'hébergeur]',
  ville: '[Ville, Code postal, Pays]',
  telephone: '[Téléphone]',
  site: '[Site web]',
};

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-[90vh] bg-zinc-50">
      <div className="max-w-[860px] mx-auto px-6 md:px-10 pt-16 pb-24 md:pt-24 md:pb-32">

        {/* En-tête */}
        <div className="mb-14 border-b border-zinc-100 pb-10">
          <p className="text-[10px] tracking-[0.25em] uppercase text-zinc-400 mb-4">
            Papeterie Anglaise
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-zinc-950 tracking-tight leading-tight mb-5">
            Mentions<br />légales
          </h1>
          <p className="text-sm text-zinc-400">
            Dernière mise à jour : {LAST_UPDATE}
          </p>
        </div>

        <div className="flex flex-col gap-12 text-zinc-600 text-sm leading-relaxed">

          {/* 1 — Éditeur */}
          <section>
            <SectionTitle index="01" title="Éditeur du site" />
            <p className="mb-4">
              Le site{' '}
              <span className="text-zinc-800">www.papeterieanglaise.be</span>{' '}
              est édité par&nbsp;:
            </p>
            <InfoBlock>
              <InfoRow label="Raison sociale" value="Papeterie Anglaise" />
              <InfoRow
                label="Forme juridique"
                value="Entreprise individuelle"
              />
              <InfoRow
                label="Adresse"
                value="Place Saint-Lambert 16 B, 1200 Bruxelles, Belgique"
              />
              <InfoRow label="N° TVA" value="BE 0403 526 532" />
              <InfoRow label="Téléphone" value="02 512 18 71" />
              <InfoRow
                label="E-mail"
                value="info@papeterieanglaise.com"
                href="mailto:info@papeterieanglaise.com"
              />
              <InfoRow
                label="Site web"
                value="www.papeterieanglaise.be"
                href="https://www.papeterieanglaise.be"
              />
            </InfoBlock>
          </section>

          {/* 2 — Responsable de la publication */}
          <section>
            <SectionTitle index="02" title="Responsable de la publication" />
            <p>
              La responsable de la publication est la Papeterie Anglaise,
              joignable à{' '}
              <a
                href="mailto:info@papeterieanglaise.com"
                className="text-zinc-800 underline underline-offset-2 hover:text-zinc-950 transition-colors"
              >
                info@papeterieanglaise.com
              </a>
              .
            </p>
          </section>

          {/* 3 — Hébergement */}
          <section>
            <SectionTitle index="03" title="Hébergement" />
            <p className="mb-4">Le site est hébergé par&nbsp;:</p>
            <InfoBlock>
              <InfoRow label="Hébergeur" value={HEBERGEUR.nom} />
              <InfoRow label="Adresse" value={HEBERGEUR.adresse} />
              <InfoRow label="Ville" value={HEBERGEUR.ville} />
              <InfoRow label="Téléphone" value={HEBERGEUR.telephone} />
              <InfoRow label="Site web" value={HEBERGEUR.site} />
            </InfoBlock>
          </section>

          {/* 4 — Propriété intellectuelle */}
          <section>
            <SectionTitle index="04" title="Propriété intellectuelle" />
            <p className="mb-3">
              L'ensemble du contenu de ce site (textes, photographies,
              illustrations, logos, mise en page) est la propriété exclusive de
              la Papeterie Anglaise ou de ses partenaires, et est protégé par
              les lois belges et internationales relatives à la propriété
              intellectuelle.
            </p>
            <p>
              Toute reproduction, représentation, modification, publication,
              adaptation ou exploitation de tout ou partie des éléments du site,
              quel que soit le moyen ou le procédé utilisé, est interdite sans
              l'autorisation écrite préalable de la Papeterie Anglaise.
            </p>
          </section>

          {/* 5 — Données personnelles */}
          <section>
            <SectionTitle index="05" title="Données personnelles" />
            <p>
              Le traitement des données personnelles des visiteurs est régi par
              notre{' '}
              <a
                href="/politique-de-confidentialite"
                className="text-zinc-800 underline underline-offset-2 hover:text-zinc-950 transition-colors"
              >
                Politique de confidentialité
              </a>
              , conformément au Règlement général sur la protection des données
              (RGPD — UE 2016/679) et à la loi belge du 30 juillet 2018 relative
              à la protection des personnes physiques à l'égard des traitements
              de données à caractère personnel.
            </p>
          </section>

          {/* 6 — Liens hypertextes */}
          <section>
            <SectionTitle index="06" title="Liens hypertextes" />
            <p className="mb-3">
              Le site peut contenir des liens vers des sites tiers. La Papeterie
              Anglaise n'exerce aucun contrôle sur ces sites et décline toute
              responsabilité quant à leur contenu ou à leur politique de
              confidentialité.
            </p>
            <p>
              La création de liens hypertextes vers ce site est autorisée sous
              réserve de ne pas porter atteinte à l'image de la Papeterie
              Anglaise.
            </p>
          </section>

          {/* 7 — Droit applicable */}
          <section>
            <SectionTitle index="07" title="Droit applicable" />
            <p>
              Le présent site et les présentes mentions légales sont soumis au
              droit belge. Tout litige sera soumis à la compétence exclusive des
              tribunaux de l'arrondissement judiciaire de Bruxelles.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}

// ── Sous-composants ────────────────────────────────────────────────────────

function SectionTitle({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4 mb-5">
      <span className="text-[10px] tracking-[0.2em] text-zinc-300 shrink-0">
        {index}
      </span>
      <h2 className="font-serif text-xl md:text-2xl text-zinc-900">{title}</h2>
    </div>
  );
}

function InfoBlock({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-zinc-100 pl-5 flex flex-col gap-2">
      {children}
    </div>
  );
}

function InfoRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-4">
      <span className="text-zinc-400 shrink-0">{label}</span>
      {href ? (
        <a
          href={href}
          className="text-zinc-700 underline underline-offset-2 hover:text-zinc-900 transition-colors"
        >
          {value}
        </a>
      ) : (
        <span className="text-zinc-700">{value}</span>
      )}
    </div>
  );
}
