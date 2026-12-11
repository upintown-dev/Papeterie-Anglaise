'use client';

import { useFormFields } from '@payloadcms/ui';

export default function ReplyButton() {
  const email = useFormFields(([fields]) => fields.email?.value as string);
  const type = useFormFields(([fields]) => fields.projectType?.value as string);
  const phone = useFormFields(([fields]) => fields.phone?.value as string);

  if (!email) return null;

  const subject = encodeURIComponent(
    `Votre demande — ${type || 'Papeterie Anglaise'}`
  );

  return (
    <div className="pa-reply">
      <a href={`mailto:${email}?subject=${subject}`}>Répondre par e-mail</a>
      {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>Appeler</a>}
    </div>
  );
}
