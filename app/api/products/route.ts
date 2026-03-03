import { type NextRequest } from 'next/server';
import { getProducts } from '@/lib/products';
import { PRODUCTS_PER_PAGE } from '@/lib/constants';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));
  const category = searchParams.get('category') || null;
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
