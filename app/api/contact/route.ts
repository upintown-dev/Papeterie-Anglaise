import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { PROJECT_TYPES } from '@/lib/contact';
import { getPayload } from 'payload';
import config from '@/payload.config';

// ── Security headers ─────────────────────────────────────────────────────────
const secureHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'no-store',
};

// ── Rate limiting ────────────────────────────────────────────────────────────
const rateLimit = new Map<string, { count: number; resetAt: number }>();
const MAX_REQUESTS = 5;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now();

  // Purge expired entries to prevent unbounded memory growth
  for (const [key, val] of rateLimit) {
    if (now > val.resetAt) rateLimit.delete(key);
  }

  const entry = rateLimit.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= MAX_REQUESTS) return false;

  entry.count++;
  return true;
}

// ── Validation ───────────────────────────────────────────────────────────────
const ALLOWED_PROJECT_TYPES = PROJECT_TYPES;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_FROM = 'Papeterie Anglaise <contact@papeterieanglaise.be>';
const CONTACT_TO = 'papeterieanglaise@gmail.com';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function validate(
  body: Record<string, unknown>
): { field: string; message: string } | null {
  const { name, email, phone, projectType, message } = body;

  const normalizedName = String(name ?? '').trim();
  if (!normalizedName) return { field: 'name', message: 'Le nom est requis.' };
  if (normalizedName.length > 100)
    return {
      field: 'name',
      message: 'Le nom ne peut pas dépasser 100 caractères.',
    };
  body.name = normalizedName;

  if (!email || String(email).trim().length === 0)
    return { field: 'email', message: "L'adresse email est requise." };
  const normalizedEmail = String(email).trim().toLowerCase();
  if (!EMAIL_RE.test(normalizedEmail))
    return { field: 'email', message: "L'adresse email n'est pas valide." };
  body.email = normalizedEmail;

  if (phone) {
    const normalizedPhone = String(phone).trim();
    if (normalizedPhone.length > 30)
      return {
        field: 'phone',
        message: 'Le numéro de téléphone est trop long.',
      };
    body.phone = normalizedPhone;
  }

  if (
    !projectType ||
    !ALLOWED_PROJECT_TYPES.includes(
      projectType as (typeof ALLOWED_PROJECT_TYPES)[number]
    )
  )
    return {
      field: 'projectType',
      message: 'Veuillez sélectionner un type de projet valide.',
    };

  const normalizedMessage = String(message ?? '').trim();
  if (!normalizedMessage || normalizedMessage.length < 10)
    return {
      field: 'message',
      message: 'Le message doit contenir au moins 10 caractères.',
    };
  if (normalizedMessage.length > 2000)
    return {
      field: 'message',
      message: 'Le message ne peut pas dépasser 2000 caractères.',
    };
  body.message = normalizedMessage;

  return null;
}

// ── Storage ──────────────────────────────────────────────────────────────────
type ContactRequest = {
  name: string;
  email: string;
  phone?: string;
  projectType: string;
  message: string;
};

const RETENTION_MS = 365 * 24 * 60 * 60 * 1000; // as stated in the privacy policy

/** Keeps the request in the dashboard, so it survives an email failure. */
async function saveMessage(data: ContactRequest): Promise<boolean> {
  try {
    const payload = await getPayload({ config });
    await payload.create({ collection: 'messages', data });
    await payload.delete({
      collection: 'messages',
      where: {
        createdAt: {
          less_than: new Date(Date.now() - RETENTION_MS).toISOString(),
        },
      },
    });
    return true;
  } catch (error) {
    console.error('[contact] message not saved:', error);
    return false;
  }
}

// ── Handler ──────────────────────────────────────────────────────────────────
export async function POST(req: Request) {
  // IP rate limiting
  // X-Real-IP is set by Nginx/Coolify to the actual client IP and cannot be spoofed.
  // X-Forwarded-For is a fallback — we take the last segment (rightmost = closest
  // trusted proxy) to prevent clients from injecting fake IPs in the first position.
  const realIp = req.headers.get('x-real-ip');
  const forwarded = req.headers.get('x-forwarded-for');
  const ip =
    realIp?.trim() ??
    (forwarded ? forwarded.split(',').at(-1)!.trim() : '127.0.0.1');

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      {
        field: 'root',
        message: 'Une erreur est survenue. Veuillez réessayer.',
      },
      { status: 400, headers: secureHeaders }
    );
  }

  // Honeypot check — silent 200 to avoid revealing detection to bots
  if (body.honeypot) {
    return NextResponse.json({ success: true }, { headers: secureHeaders });
  }

  // Input validation
  const validationError = validate(body);
  if (validationError) {
    return NextResponse.json(validationError, {
      status: 400,
      headers: secureHeaders,
    });
  }

  // Checked after validation so that typos don't use up the visitor's quota
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      {
        field: 'root',
        message:
          'Trop de messages envoyés. Réessayez dans une heure ou écrivez-nous à',
      },
      { status: 429, headers: secureHeaders }
    );
  }

  const { name, email, phone, projectType, message } = body as ContactRequest;
  const saved = await saveMessage({ name, email, phone, projectType, message });

  // Send email via Resend
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error('RESEND_API_KEY is not configured');

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      replyTo: email,
      subject: `Nouveau message – ${projectType}`,
      text: [
        `Nom : ${name}`,
        `Email : ${email}`,
        phone ? `Téléphone : ${phone}` : null,
        `Type de projet : ${projectType}`,
        ``,
        message,
      ]
        .filter(Boolean)
        .join('\n'),
    });

    if (error) throw error;

    // The shop has the request at this point: a failed confirmation must not be
    // reported as an error, or the visitor would send the request again.
    const confirmation = {
      from: CONTACT_FROM,
      to: email,
      subject: 'Confirmation de votre demande — Papeterie Anglaise',
      html: `
        <div style="margin:0;padding:24px 0;background:#f5f5f4;font-family:Georgia,'Times New Roman',serif;color:#1c1917;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;padding:0 16px;">
            <tr>
              <td>
                <div style="background:#ffffff;border:1px solid #e7e5e4;border-radius:14px;overflow:hidden;">
                  <div style="background:linear-gradient(135deg,#292524,#44403c);padding:22px 28px;">
                    <p style="margin:0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#d6d3d1;">Papeterie Anglaise</p>
                    <h1 style="margin:8px 0 0;font-size:24px;line-height:1.25;color:#fafaf9;font-weight:500;">Confirmation de votre demande</h1>
                  </div>

                  <div style="padding:26px 28px;">
                    <p style="margin:0 0 14px;font-size:16px;line-height:1.7;">Bonjour ${escapeHtml(name)},</p>
                    <p style="margin:0 0 12px;font-size:16px;line-height:1.7;">Nous avons bien reçu votre message et nous vous remercions de votre confiance.</p>
                    <p style="margin:0 0 20px;font-size:16px;line-height:1.7;">Notre équipe vous répondra dans les meilleurs délais.</p>

                    <div style="background:#fafaf9;border:1px solid #e7e5e4;border-radius:10px;padding:16px 18px;">
                      <p style="margin:0 0 10px;font-size:13px;text-transform:uppercase;letter-spacing:0.06em;color:#78716c;">Récapitulatif</p>
                      <p style="margin:0 0 8px;font-size:15px;line-height:1.6;"><strong>Type de projet:</strong> ${escapeHtml(projectType)}</p>
                      ${phone ? `<p style="margin:0 0 8px;font-size:15px;line-height:1.6;"><strong>Téléphone:</strong> ${escapeHtml(phone)}</p>` : ''}
                      <p style="margin:0 0 6px;font-size:15px;line-height:1.6;"><strong>Message:</strong></p>
                      <p style="margin:0;font-size:15px;line-height:1.7;color:#44403c;white-space:normal;">${escapeHtml(message).replaceAll('\n', '<br/>')}</p>
                    </div>

                    <p style="margin:20px 0 0;font-size:14px;line-height:1.7;color:#57534e;">Ceci est un email automatique, merci de ne pas y répondre directement.</p>
                    <p style="margin:8px 0 0;font-size:14px;line-height:1.7;color:#57534e;">Pour toute information complémentaire: <a href="mailto:papeterieanglaise@gmail.com" style="color:#1c1917;text-decoration:underline;">papeterieanglaise@gmail.com</a></p>
                  </div>

                  <div style="padding:16px 28px;background:#fafaf9;border-top:1px solid #e7e5e4;">
                    <p style="margin:0;font-size:13px;color:#78716c;">Papeterie Anglaise · Place Saint-Lambert 16 B, 1200 Bruxelles</p>
                  </div>
                </div>
              </td>
            </tr>
          </table>
        </div>
      `,
      text: [
        `Bonjour ${name},`,
        '',
        'Nous avons bien reçu votre message et nous vous remercions.',
        'Notre équipe vous répondra dans les meilleurs délais.',
        '',
        'Récapitulatif de votre demande :',
        `- Type de projet : ${projectType}`,
        phone ? `- Téléphone : ${phone}` : null,
        '- Message :',
        message,
        '',
        'Ceci est un email automatique, merci de ne pas y répondre directement.',
        'Pour toute information complémentaire, vous pouvez nous écrire à papeterieanglaise@gmail.com.',
        '',
        'Papeterie Anglaise',
      ]
        .filter(Boolean)
        .join('\n'),
    };

    try {
      const { error: confirmationError } =
        await resend.emails.send(confirmation);
      if (confirmationError) throw confirmationError;
    } catch (confirmationError) {
      console.error('[contact] confirmation email failed:', confirmationError);
    }

    return NextResponse.json({ success: true }, { headers: secureHeaders });
  } catch (error) {
    console.error('[contact] resend error:', error);
    if (saved) {
      return NextResponse.json({ success: true }, { headers: secureHeaders });
    }
    return NextResponse.json(
      {
        field: 'root',
        message: 'Une erreur est survenue. Veuillez réessayer.',
      },
      { status: 500, headers: secureHeaders }
    );
  }
}
