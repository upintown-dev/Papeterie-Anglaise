import { type NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/lib/products';
import { PRODUCTS_PER_PAGE } from '@/lib/constants';

// ── Rate limiting ────────────────────────────────────────────────────────────
const rateLimit = new Map<string, { count: number; resetAt: number }>();
const MAX_REQUESTS = 60;
const WINDOW_MS = 60 * 1000; // 1 minute

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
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

export async function GET(request: NextRequest) {
  const realIp = request.headers.get('x-real-ip');
  const forwarded = request.headers.get('x-forwarded-for');
  const ip =
    realIp?.trim() ??
    (forwarded ? forwarded.split(',').at(-1)!.trim() : '127.0.0.1');

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const { searchParams } = request.nextUrl;

  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));

  const rawCategory = searchParams.get('category');
  const category =
    rawCategory && /^\d+$/.test(rawCategory) ? rawCategory : null;

  const search = searchParams.get('q')?.trim() || null;
  const limit = Math.min(
    48,
    Math.max(
      1,
      parseInt(searchParams.get('limit') ?? String(PRODUCTS_PER_PAGE), 10)
    )
  );

  const result = await getProducts({
    categoryId: category,
    search,
    page,
    limit,
  });

  return Response.json(result);
}
