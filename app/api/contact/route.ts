import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

/** Escapes user input before embedding in an HTML email template. */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, projectType, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Champs requis manquants.' },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(String(name));
    const safeEmail = escapeHtml(String(email));
    const safePhone = phone ? escapeHtml(String(phone)) : null;
    const safeProjectType = escapeHtml(String(projectType ?? ''));
    const safeMessage = escapeHtml(String(message));

    await resend.emails.send({
      from: 'Papeterie Anglaise <contact@papeterieanglaise.com>',
      to: 'info@papeterieanglaise.com',
      replyTo: safeEmail,
      subject: `Nouveau projet — ${safeProjectType} — ${safeName}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #18181b;">
          <h2 style="font-size: 22px; font-weight: normal; border-bottom: 1px solid #e4e4e7; padding-bottom: 16px; margin-bottom: 24px;">
            Nouvelle demande de projet
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.8;">
            <tr>
              <td style="padding: 6px 0; color: #71717a; width: 140px; vertical-align: top;">Nom</td>
              <td style="padding: 6px 0;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #71717a; vertical-align: top;">Email</td>
              <td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #343aed;">${safeEmail}</a></td>
            </tr>
            ${safePhone ? `<tr><td style="padding: 6px 0; color: #71717a; vertical-align: top;">Téléphone</td><td style="padding: 6px 0;">${safePhone}</td></tr>` : ''}
            <tr>
              <td style="padding: 6px 0; color: #71717a; vertical-align: top;">Type de projet</td>
              <td style="padding: 6px 0;">${safeProjectType}</td>
            </tr>
          </table>
          <div style="margin-top: 24px; border-top: 1px solid #e4e4e7; padding-top: 20px;">
            <p style="color: #71717a; font-size: 13px; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.1em;">Message</p>
            <p style="font-size: 14px; line-height: 1.8; white-space: pre-wrap;">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: "Erreur lors de l'envoi." },
      { status: 500 }
    );
  }
}
