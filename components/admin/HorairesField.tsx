'use client';

import { FieldDescription, FieldError, useField } from '@payloadcms/ui';
import type { JSONFieldClientProps } from 'payload';
import {
  HORAIRES_PAR_DEFAUT,
  JOURS,
  type Horaires,
  type Jour,
  type Plage,
} from '@/lib/horaires';

const MATIN: Plage = ['10:00', '13:00'];
const APRES_MIDI: Plage = ['14:00', '18:00'];

export default function HorairesField({ path }: JSONFieldClientProps) {
  const { value, setValue, showError, errorMessage } = useField<Horaires>({
    path,
  });
  const horaires = value ?? HORAIRES_PAR_DEFAUT;

  const update = (jour: Jour, plages: Plage[]) =>
    setValue({ ...horaires, [jour]: plages });

  const setHeure = (jour: Jour, i: number, side: 0 | 1, heure: string) =>
    update(
      jour,
      horaires[jour].map((plage, n) =>
        n !== i ? plage : side === 0 ? [heure, plage[1]] : [plage[0], heure]
      )
    );

  return (
    <fieldset className="pa-hours field-type">
      <legend>Horaires d&apos;ouverture</legend>
      <FieldDescription
        path={path}
        description="Décochez un jour pour indiquer qu'il est fermé."
      />
      {JOURS.map(([jour, label]) => {
        const plages = horaires[jour] ?? [];
        return (
          <div key={jour} className="pa-hours__day">
            <label className="pa-hours__name">
              <input
                type="checkbox"
                checked={plages.length > 0}
                onChange={(e) =>
                  update(jour, e.target.checked ? [MATIN, APRES_MIDI] : [])
                }
              />
              {label}
            </label>

            {plages.length === 0 && (
              <span className="pa-hours__closed">Fermé</span>
            )}

            {plages.map(([de, a], i) => (
              <span key={i} className="pa-hours__slot">
                <input
                  type="time"
                  value={de}
                  aria-label={`${label}, ouverture ${i + 1}`}
                  onChange={(e) => setHeure(jour, i, 0, e.target.value)}
                />
                à
                <input
                  type="time"
                  value={a}
                  aria-label={`${label}, fermeture ${i + 1}`}
                  onChange={(e) => setHeure(jour, i, 1, e.target.value)}
                />
              </span>
            ))}

            {plages.length === 2 && (
              <button
                type="button"
                onClick={() => update(jour, [[plages[0][0], plages[1][1]]])}
              >
                Sans pause
              </button>
            )}
            {plages.length === 1 && (
              <button
                type="button"
                onClick={() => update(jour, [MATIN, APRES_MIDI])}
              >
                Avec pause
              </button>
            )}
          </div>
        );
      })}
      <FieldError path={path} showError={showError} message={errorMessage} />
    </fieldset>
  );
}
