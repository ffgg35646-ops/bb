import { ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_CATEGORY_BANNER_BYTES = 8 * 1024 * 1024;

type StoredCategoryBannerImage = {
  imageDataBase64?: string;
  contentType?: string;
};

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!ObjectId.isValid(id) || new ObjectId(id).toHexString() !== id.toLowerCase()) {
    return new NextResponse('Invalid image id', { status: 400 });
  }
  if (!process.env.MONGODB_URI) {
    return new NextResponse('Category banner image service not configured', { status: 503 });
  }

  try {
    const db = await getDb();
    const banner = await db.collection<StoredCategoryBannerImage>('category_banners')
      .findOne({ _id: new ObjectId(id) });
    if (!banner || typeof banner.imageDataBase64 !== 'string' || !banner.imageDataBase64) {
      return new NextResponse('Image not found', { status: 404 });
    }

    const imageBytes = Buffer.from(banner.imageDataBase64, 'base64');
    if (!imageBytes.length || imageBytes.length > MAX_CATEGORY_BANNER_BYTES) {
      return new NextResponse('Stored image is invalid', { status: 404 });
    }
    const contentType = typeof banner.contentType === 'string' && banner.contentType.startsWith('image/')
      ? banner.contentType
      : 'image/jpeg';

    return new NextResponse(imageBytes, {
      status: 200,
      headers: {
        'content-type': contentType,
        'cache-control': 'public, max-age=3600, stale-while-revalidate=86400',
        'x-content-type-options': 'nosniff'
      }
    });
  } catch (error) {
    console.error('Category banner image load failed:', error instanceof Error ? error.message : 'Unknown error');
    return new NextResponse('Unable to load image', { status: 500 });
  }
}
