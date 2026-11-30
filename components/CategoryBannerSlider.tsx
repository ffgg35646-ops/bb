'use client';

import { useEffect, useState } from 'react';
import type { CategoryBanner } from '@/lib/category-banners';

export default function CategoryBannerSlider({
  categoryName,
  banners
}: {
  categoryName: string;
  banners: CategoryBanner[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const signature = banners.map((banner) => banner.id).join('|');

  useEffect(() => {
    setActiveIndex(0);
  }, [signature]);

  useEffect(() => {
    if (banners.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % banners.length);
    }, 6_000);
    return () => window.clearInterval(timer);
  }, [banners.length, signature]);

  if (!banners.length) return null;

  return (
    <section className="category-banner-slider" aria-label={'بانرات قسم ' + categoryName}>
      <div className="category-banner-frame">
        <div
          className="category-banner-track"
          style={{ transform: 'translateX(-' + activeIndex * 100 + '%)' }}
        >
          {banners.map((banner, index) => (
            <div
              className="category-banner-slide"
              key={banner.id}
              aria-hidden={index !== activeIndex}
            >
              <img
                src={banner.imageUrl}
                alt={banner.alt || categoryName}
                loading={index === activeIndex ? 'eager' : 'lazy'}
                fetchPriority={index === activeIndex ? 'high' : 'auto'}
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden';
                }}
              />
            </div>
          ))}
        </div>
        {banners.length > 1 ? (
          <div className="category-banner-dots">
            {banners.map((banner, index) => (
              <button
                type="button"
                key={banner.id}
                className={index === activeIndex ? 'is-active' : ''}
                aria-label={'الصورة ' + (index + 1)}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
