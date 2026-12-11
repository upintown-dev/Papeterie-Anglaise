import { unstable_cache } from 'next/cache';
import { getPayload } from 'payload';
import config from '@/payload.config';
import type { Avi, Boutique } from '@/payload-types';
import { HORAIRES_PAR_DEFAUT, type Horaires } from './horaires';

export type BoutiqueInfo = {
  horaires: Horaires;
  telephone: string;
  annonce: string | null;
  fermetures: { du: string; au: string }[];
  googleNote: number | null;
  googleAvis: number | null;
};

const DEFAULTS: BoutiqueInfo = {
  horaires: HORAIRES_PAR_DEFAUT,
  telephone: '+32 2 512 18 71',
  annonce: null,
  fermetures: [],
  googleNote: null,
  googleAvis: null,
};

const fetchBoutique = unstable_cache(
  async (): Promise<BoutiqueInfo> => {
    const payload = await getPayload({ config });
    const doc: Boutique = await payload.findGlobal({ slug: 'boutique' });
    return {
      horaires:
        (doc.horaires as Horaires | null | undefined) ?? DEFAULTS.horaires,
      telephone: doc.telephone || DEFAULTS.telephone,
      annonce: doc.annonce?.trim() || null,
      fermetures: (doc.fermetures ?? []).map(({ du, au }) => ({ du, au })),
      googleNote: doc.googleNote ?? null,
      googleAvis: doc.googleAvis ?? null,
    };
  },
  ['boutique'],
  { revalidate: 3600, tags: ['boutique'] }
);

export async function getBoutique(): Promise<BoutiqueInfo> {
  try {
    return await fetchBoutique();
  } catch (err) {
    console.error('[getBoutique]', err);
    return DEFAULTS;
  }
}

export const getAvis = unstable_cache(
  async (): Promise<{ name: string; text: string }[]> => {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: 'avis',
      sort: '_order',
      limit: 6,
    });
    return docs.map(({ name, text }: Avi) => ({ name, text }));
  },
  ['avis'],
  { revalidate: 3600, tags: ['avis'] }
);

const TZ = 'Europe/Brussels';
const NOTICE_DAYS = 14;
const isoDay = (d: Date) => d.toLocaleDateString('sv-SE', { timeZone: TZ });
const longDay = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-BE', {
    timeZone: TZ,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

/** Messages for the top banner: current or upcoming closure, and announcement. */
export function getNotices(
  { annonce, fermetures }: BoutiqueInfo,
  now = new Date()
): string[] {
  const today = isoDay(now);
  const horizon = isoDay(new Date(now.getTime() + NOTICE_DAYS * 86_400_000));

  const next = fermetures
    .filter(
      ({ du, au }) =>
        isoDay(new Date(au)) >= today && isoDay(new Date(du)) <= horizon
    )
    .sort((a, b) => a.du.localeCompare(b.du))[0];

  const closure = next
    ? isoDay(new Date(next.du)) === isoDay(new Date(next.au))
      ? `La boutique sera fermée le ${longDay(next.du)}.`
      : `Fermeture de la boutique du ${longDay(next.du)} au ${longDay(next.au)} inclus.`
    : null;

  return [closure, annonce].filter((n): n is string => Boolean(n));
}
