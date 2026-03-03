import { NextResponse } from 'next/server';

// ── Security headers ─────────────────────────────────────────────────────────
const secureHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'no-store',
};

// ── Rate limiting ────────────────────────────────────────────────────────────
const rateLimit = new Map<string, { count: number; resetAt: number }>();
const MAX_REQUESTS = 3;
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
const ALLOWED_PROJECT_TYPES = [
  'Faire-part de mariage',
  'Faire-part de naissance',
  "Cartons d'invitation",
  'Cartes de visite',
  'Livrets de messe',
  'Menus & cartons de table',
  'Cartes de correspondance',
  'Souvenirs de communion',
  'Autre',
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(
  body: Record<string, unknown>
): { field: string; message: string } | null {
  const { name, email, phone, projectType, message } = body;

  const normalizedName = String(name).trim();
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

  const normalizedMessage = String(message).trim();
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

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      {
        field: 'root',
        message: 'Trop de tentatives. Réessayez dans une heure.',
      },
      { status: 429, headers: secureHeaders }
    );
  }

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

  // Forward to n8n
  try {
    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    const webhookSecret = process.env.WEBHOOK_SECRET;

    if (!webhookUrl) throw new Error('N8N_WEBHOOK_URL is not configured');
    if (!webhookSecret) throw new Error('WEBHOOK_SECRET is not configured');

    const { name, email, phone, projectType, message } = body;

    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 8000);

    const n8nRes = await fetch(webhookUrl, {
      method: 'POST',
      signal: abort.signal,
      headers: {
        'Content-Type': 'application/json',
        'x-webhook-secret': webhookSecret,
      },
      body: JSON.stringify({ name, email, phone, projectType, message }),
    });

    clearTimeout(timeout);

    if (!n8nRes.ok) throw new Error(`n8n responded with ${n8nRes.status}`);

    return NextResponse.json({ success: true }, { headers: secureHeaders });
  } catch (error) {
    console.error('[contact] webhook error:', error);
    return NextResponse.json(
      {
        field: 'root',
        message: 'Une erreur est survenue. Veuillez réessayer.',
      },
      { status: 500, headers: secureHeaders }
    );
  }
}
