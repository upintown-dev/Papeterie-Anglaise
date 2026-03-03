import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politique de Confidentialité',
  description:
    'Politique de confidentialité et de protection des données personnelles de la Papeterie Anglaise, conformément au RGPD et à la législation belge.',
  robots: { index: false, follow: false },
};

const LAST_UPDATE = '3 mars 2026';

export default function PolitiqueDeConfidentialitePage() {
  return (
    <main className="min-h-[90vh] bg-zinc-50">
      <div className="max-w-[860px] mx-auto px-6 md:px-10 pt-16 pb-24 md:pt-24 md:pb-32">
        {/* En-tête */}
        <div className="mb-14 border-b border-zinc-100 pb-10">
          <p className="text-[10px] tracking-[0.25em] uppercase text-zinc-400 mb-4">
            Papeterie Anglaise
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-zinc-950 tracking-tight leading-tight mb-5">
            Politique de
            <br />
            confidentialité
          </h1>
          <p className="text-sm text-zinc-400">
            Dernière mise à jour : {LAST_UPDATE}
          </p>
        </div>

        <div className="flex flex-col gap-12 text-zinc-600 text-sm leading-relaxed">
          {/* 1 */}
          <section>
            <SectionTitle index="01" title="Responsable du traitement" />
            <p>
              Le responsable du traitement des données à caractère personnel
              collectées sur ce site est&nbsp;:
            </p>
            <div className="mt-4 border-l-2 border-zinc-100 pl-5 flex flex-col gap-1 text-zinc-700">
              <p className="font-medium">Papeterie Anglaise</p>
              <p>Place Saint-Lambert 16 B, 1200 Bruxelles, Belgique</p>
              <p>N° TVA&nbsp;: BE 0403 526 532</p>
              <p>
                E-mail&nbsp;:{' '}
                <a
                  href="mailto:info@papeterieanglaise.com"
                  className="underline underline-offset-2 hover:text-zinc-900 transition-colors"
                >
                  info@papeterieanglaise.com
                </a>
              </p>
              <p>Tél.&nbsp;: 02 512 18 71</p>
            </div>
          </section>

          {/* 2 */}
          <section>
            <SectionTitle index="02" title="Données collectées" />
            <p className="mb-4">
              Nous collectons uniquement les données strictement nécessaires aux
              finalités décrites ci-dessous&nbsp;:
            </p>
            <div className="flex flex-col gap-6">
              <DataBlock
                label="Formulaire de contact"
                items={[
                  'Nom et prénom',
                  'Adresse e-mail',
                  'Numéro de téléphone (facultatif)',
                  'Type de projet',
                  'Message libre',
                ]}
              />
              <DataBlock
                label="Cookies Google Maps (avec consentement)"
                items={[
                  'NID — préférences Google',
                  '_Secure-OSID, OSID — authentification de session',
                  "1P_JAR, CONSENT — mesure d\'audience et publicité Google",
                ]}
              />
              <DataBlock
                label="Sentry — monitoring des erreurs"
                items={[
                  'User-agent du navigateur',
                  "URL de la page au moment de l'erreur",
                  "Contexte technique de l'erreur (sans données personnelles intentionnelles)",
                ]}
              />
              <DataBlock
                label="Umami Analytics — statistiques de visite"
                items={[
                  'Pages visitées (anonymisées)',
                  "Pays d'origine (pays uniquement)",
                  "Type d'appareil et navigateur (agrégés)",
                  "Aucun cookie n'est déposé — aucune donnée personnelle identifiable",
                ]}
              />
            </div>
          </section>

          {/* 3 */}
          <section>
            <SectionTitle index="03" title="Finalités et bases légales" />
            <div className="flex flex-col gap-4">
              <LegalRow
                purpose="Répondre aux demandes de contact et de devis"
                basis="Intérêt légitime (art. 6.1.f RGPD)"
              />
              <LegalRow
                purpose="Afficher la carte Google Maps sur la page Contact"
                basis="Consentement (art. 6.1.a RGPD)"
              />
              <LegalRow
                purpose="Surveiller la stabilité technique du site (Sentry)"
                basis="Intérêt légitime (art. 6.1.f RGPD)"
              />
              <LegalRow
                purpose="Mesurer l'audience du site de façon anonymisée (Umami)"
                basis="Intérêt légitime (art. 6.1.f RGPD) — aucune donnée personnelle"
              />
            </div>
          </section>

          {/* 4 */}
          <section>
            <SectionTitle index="04" title="Durée de conservation" />
            <div className="flex flex-col gap-4">
              <LegalRow
                purpose="Données du formulaire de contact"
                basis="Durée nécessaire au traitement de la demande, puis suppression"
              />
              <LegalRow
                purpose="Données Sentry (erreurs)"
                basis="90 jours (paramètre par défaut Sentry)"
              />
              <LegalRow
                purpose="Données Umami"
                basis="Conservées de manière agrégée, sans données personnelles"
              />
              <LegalRow
                purpose="Cookies Google Maps"
                basis="Durée définie par Google (variable selon le cookie)"
              />
            </div>
          </section>

          {/* 5 */}
          <section>
            <SectionTitle index="05" title="Sous-traitants et destinataires" />
            <p className="mb-4">
              Vos données peuvent être transmises aux sous-traitants suivants,
              dans le cadre exclusif des finalités mentionnées ci-dessus&nbsp;:
            </p>
            <div className="flex flex-col gap-3">
              <ProcessorRow
                name="Google LLC"
                purpose="Google Maps (affichage cartographique)"
                country="États-Unis"
                privacy="https://policies.google.com/privacy"
              />
              <ProcessorRow
                name="Sentry (Functional Software Inc.)"
                purpose="Monitoring et journalisation des erreurs techniques"
                country="États-Unis"
                privacy="https://sentry.io/privacy/"
              />
              <ProcessorRow
                name="Umami"
                purpose="Statistiques de visite anonymisées"
                country="Serveur hébergé par nos soins (UE)"
                privacy="https://umami.is/privacy"
              />
            </div>
            <p className="mt-4 text-zinc-400 text-xs leading-relaxed">
              Les transferts vers les États-Unis s&#39;effectuent dans le cadre
              du Data Privacy Framework (DPF) ou de clauses contractuelles types
              approuvées par la Commission européenne.
            </p>
          </section>

          {/* 6 */}
          <section>
            <SectionTitle index="06" title="Vos droits" />
            <p className="mb-4">
              Conformément au RGPD (Règlement (UE) 2016/679), vous disposez des
              droits suivants sur vos données personnelles&nbsp;:
            </p>
            <ul className="flex flex-col gap-2 pl-5">
              {[
                ["Droit d'accès", 'obtenir une copie de vos données'],
                ['Droit de rectification', 'corriger des données inexactes'],
                [
                  "Droit à l'effacement",
                  'demander la suppression de vos données',
                ],
                [
                  "Droit d'opposition",
                  "vous opposer à un traitement basé sur l'intérêt légitime",
                ],
                [
                  'Droit à la portabilité',
                  'recevoir vos données dans un format structuré',
                ],
                [
                  'Retrait du consentement',
                  'retirer à tout moment votre consentement aux cookies Google Maps via la bannière en bas de page',
                ],
              ].map(([right, desc]) => (
                <li key={right} className="flex gap-2">
                  <span className="text-zinc-300 mt-1 shrink-0">—</span>
                  <span>
                    <span className="text-zinc-800 font-medium">{right}</span> :{' '}
                    {desc}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5">
              Pour exercer vos droits, contactez-nous à{' '}
              <a
                href="mailto:info@papeterieanglaise.com"
                className="text-zinc-800 underline underline-offset-2 hover:text-zinc-950 transition-colors"
              >
                info@papeterieanglaise.com
              </a>
              . Nous répondrons dans un délai d&#39;un mois.
            </p>
          </section>

          {/* 7 */}
          <section>
            <SectionTitle index="07" title="Droit de réclamation" />
            <p>
              Si vous estimez que le traitement de vos données personnelles
              contrevient au RGPD, vous avez le droit d&#39;introduire une
              réclamation auprès de l&#39;
              <strong className="text-zinc-800 font-medium">
                Autorité de Protection des Données (APD)
              </strong>{' '}
              belge&nbsp;:
            </p>
            <div className="mt-4 border-l-2 border-zinc-100 pl-5 flex flex-col gap-1 text-zinc-700">
              <p>Rue de la Presse 35, 1000 Bruxelles</p>
              <p>
                <a
                  href="https://www.autoriteprotectiondonnees.be"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-zinc-900 transition-colors"
                >
                  www.autoriteprotectiondonnees.be
                </a>
              </p>
            </div>
          </section>

          {/* 8 */}
          <section>
            <SectionTitle index="08" title="Gestion des cookies" />
            <p>
              Vous pouvez modifier votre choix à tout moment en vidant les
              données de votre navigateur (localStorage), ou en contactant notre
              équipe. Par défaut, aucun cookie Google n&#39;est déposé tant que
              vous n&#39;avez pas donné votre consentement via la bannière
              présente sur ce site.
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
    <div className="flex items-baseline gap-3 mb-5">
      <span className="text-[11px] tracking-[0.2em] font-medium text-zinc-900 shrink-0">
        {index}
      </span>
      <h2 className="font-serif text-xl md:text-2xl text-zinc-900">{title}</h2>
    </div>
  );
}

function DataBlock({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-2">
        {label}
      </p>
      <ul className="flex flex-col gap-1 pl-4">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-zinc-300 shrink-0">–</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LegalRow({ purpose, basis }: { purpose: string; basis: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-6 py-3 border-b border-zinc-100">
      <p className="text-zinc-700">{purpose}</p>
      <p className="text-zinc-400">{basis}</p>
    </div>
  );
}

function ProcessorRow({
  name,
  purpose,
  country,
  privacy,
}: {
  name: string;
  purpose: string;
  country: string;
  privacy: string;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[180px_1fr_140px_auto] gap-2 md:gap-4 py-3 border-b border-zinc-100 items-baseline">
      <p className="font-medium text-zinc-800">{name}</p>
      <p>{purpose}</p>
      <p className="text-zinc-400">{country}</p>
      <Link
        href={privacy}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[10px] tracking-[0.15em] uppercase text-zinc-400 hover:text-zinc-700 underline underline-offset-2 transition-colors whitespace-nowrap"
      >
        Politique ↗
      </Link>
    </div>
  );
}
