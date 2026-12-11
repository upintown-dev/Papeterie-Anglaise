import Link from 'next/link';
import type { ServerProps } from 'payload';

const ADMIN = '/admin';

export default async function Dashboard({ payload, user }: ServerProps) {
  const [published, drafts, unread, categories] = await Promise.all([
    payload.count({
      collection: 'products',
      where: { _status: { equals: 'published' } },
    }),
    payload.count({
      collection: 'products',
      where: { _status: { equals: 'draft' } },
    }),
    payload.count({
      collection: 'messages',
      where: { handled: { not_equals: true } },
    }),
    payload.count({ collection: 'categories' }),
  ]);

  const plural = (n: number, one: string, many: string) =>
    `${n} ${n > 1 ? many : one}`;

  const cards = [
    {
      href: `${ADMIN}/collections/products`,
      title: 'Mes produits',
      text: `${plural(published.totalDocs, 'visible', 'visibles')} sur le site, ${plural(drafts.totalDocs, 'brouillon', 'brouillons')}`,
    },
    {
      href: `${ADMIN}/collections/messages`,
      title: 'Messages reçus',
      text: unread.totalDocs
        ? `${plural(unread.totalDocs, 'message', 'messages')} à traiter`
        : 'Aucun message à traiter',
      alert: unread.totalDocs > 0,
    },
    {
      href: `${ADMIN}/globals/boutique`,
      title: 'Horaires et congés',
      text: 'Annoncer une fermeture ou changer les heures',
    },
    {
      href: `${ADMIN}/collections/categories`,
      title: 'Catégories',
      text: plural(categories.totalDocs, 'catégorie', 'catégories'),
    },
    {
      href: `${ADMIN}/collections/avis`,
      title: 'Avis clients',
      text: "Choisir les avis affichés sur l'accueil",
    },
    {
      href: `${ADMIN}/collections/media`,
      title: 'Photos',
      text: 'Toutes les photos du site',
    },
  ];

  return (
    <div className="pa-home gutter--left gutter--right">
      <header className="pa-home__header">
        <div>
          <h1>Bonjour</h1>
          <p>Que souhaitez-vous faire ?</p>
        </div>
        <a href="/" target="_blank" rel="noopener noreferrer">
          Voir mon site
        </a>
      </header>

      <Link
        className="pa-home__primary"
        href={`${ADMIN}/collections/products/create`}
      >
        <span aria-hidden>+</span> Ajouter un produit
      </Link>

      <nav className="pa-home__grid" aria-label="Accès rapides">
        {cards.map(({ href, title, text, alert }) => (
          <Link
            key={href}
            href={href}
            className={`pa-home__card${alert ? ' pa-home__card--alert' : ''}`}
          >
            <strong>{title}</strong>
            <span>{text}</span>
          </Link>
        ))}
      </nav>

      {user?.role === 'admin' && (
        <p className="pa-home__admin">
          Compte administrateur : les champs techniques (slug, SEO, SKU) sont
          visibles pour vous, pas pour le client.{' '}
          <Link href={`${ADMIN}/collections/users`}>Utilisateurs</Link>
        </p>
      )}
    </div>
  );
}
