import { ObjectId, type Db } from 'mongodb';

export type CategoryBanner = {
  id: string;
  imageUrl: string;
  alt: string;
};

export type CategoryBannersByCategory = Record<string, CategoryBanner[]>;

type StoredCategoryBanner = {
  _id: ObjectId;
  categoryId: string;
  imageUrl?: string;
  alt?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

function isHttpsImageUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export async function listCategoryBanners(db: Db): Promise<CategoryBannersByCategory> {
  const records = await db.collection<StoredCategoryBanner>('category_banners')
    .find({ categoryId: { $type: 'string' } })
    .sort({ createdAt: 1, _id: 1 })
    .limit(1200)
    .toArray();

  const grouped: CategoryBannersByCategory = {};
  for (const record of records) {
    const categoryId = typeof record.categoryId === 'string' ? record.categoryId : '';
    if (!ObjectId.isValid(categoryId)) continue;

    const id = record._id.toHexString();
    const updatedAt = record.updatedAt instanceof Date
      ? record.updatedAt.getTime()
      : record.createdAt instanceof Date
        ? record.createdAt.getTime()
        : 0;
    const banner: CategoryBanner = {
      id,
      imageUrl: isHttpsImageUrl(record.imageUrl)
        ? record.imageUrl
        : '/api/category-banners/' + id + '/image' + (updatedAt ? '?v=' + updatedAt : ''),
      alt: typeof record.alt === 'string' && record.alt.trim() ? record.alt.trim() : 'بانر القسم'
    };
    (grouped[categoryId] ||= []).push(banner);
  }

  return grouped;
}
