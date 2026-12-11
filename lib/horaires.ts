/** Opening hours — shared by the admin field, the site and the JSON-LD. */

export const JOURS = [
  ['lundi', 'Lundi', 'Monday'],
  ['mardi', 'Mardi', 'Tuesday'],
  ['mercredi', 'Mercredi', 'Wednesday'],
  ['jeudi', 'Jeudi', 'Thursday'],
  ['vendredi', 'Vendredi', 'Friday'],
  ['samedi', 'Samedi', 'Saturday'],
  ['dimanche', 'Dimanche', 'Sunday'],
] as const;

export type Jour = (typeof JOURS)[number][0];
/** [opening, closing] as HH:MM. No slot means closed. */
export type Plage = [string, string];
export type Horaires = Record<Jour, Plage[]>;

const OUVERT: Plage[] = [
  ['10:00', '13:00'],
  ['14:00', '18:00'],
];

export const HORAIRES_PAR_DEFAUT: Horaires = {
  lundi: OUVERT,
  mardi: OUVERT,
  mercredi: OUVERT,
  jeudi: OUVERT,
  vendredi: OUVERT,
  samedi: OUVERT,
  dimanche: [],
};

const HEURE = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Returns an error message for the shop owner, or true. */
export function validerHoraires(value: unknown): string | true {
  if (value === null || value === undefined) return true;
  for (const [jour, label] of JOURS) {
    const plages = (value as Partial<Horaires>)[jour];
    if (!Array.isArray(plages) || plages.length > 2)
      return `${label} : horaires incomplets.`;
    let previous = '';
    for (const plage of plages) {
      const [de = '', a = ''] = Array.isArray(plage) ? plage : [];
      if (!HEURE.test(de) || !HEURE.test(a))
        return `${label} : indiquez une heure d'ouverture et de fermeture.`;
      if (de >= a || de < previous)
        return `${label} : les heures ne se suivent pas.`;
      previous = a;
    }
  }
  return true;
}

const heure = (h: string) => h.replace(':', 'h').replace('h00', 'h');

export function formatPlages(plages: Plage[]): string {
  if (plages.length === 0) return 'Fermé';
  return plages.map(([de, a]) => `${heure(de)} – ${heure(a)}`).join(' & ');
}

/** Groups consecutive days that share the same hours: « Lundi — Samedi ». */
export function grouperHoraires(
  horaires: Horaires
): { day: string; time: string; closed: boolean }[] {
  const groups: { first: string; last: string; time: string }[] = [];
  for (const [jour, label] of JOURS) {
    const time = formatPlages(horaires[jour]);
    const current = groups.at(-1);
    if (current?.time === time) current.last = label;
    else groups.push({ first: label, last: label, time });
  }
  return groups.map(({ first, last, time }) => ({
    day: first === last ? first : `${first} — ${last}`,
    time,
    closed: time === 'Fermé',
  }));
}

export function horairesJsonLd(horaires: Horaires) {
  return JOURS.flatMap(([jour, , dayOfWeek]) =>
    horaires[jour].map(([opens, closes]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek,
      opens,
      closes,
    }))
  );
}
