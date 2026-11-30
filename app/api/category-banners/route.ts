import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { listCategoryBanners } from '@/lib/category-banners';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const headers = { 'cache-control': 'no-store, max-age=0, must-revalidate' };
  if (!process.env.MONGODB_URI) {
    return NextResponse.json({ banners: {} }, { headers });
  }

  try {
    const db = await getDb();
    const banners = await listCategoryBanners(db);
    return NextResponse.json({ banners }, { headers });
  } catch (error) {
    console.error('Category banners load failed:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json(
      { error: 'تعذر تحميل بانرات الأقسام.' },
      { status: 503, headers }
    );
  }
}
