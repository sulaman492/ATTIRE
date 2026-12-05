"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { formatPrice, type ProductView } from "@/app/lib/product.types";

const SWATCH_PALETTES = [
  ["#141414", "#9E9E9E", "#D6D5D2"],
  ["#141414", "#959595", "#B0B0B0"],
  ["#1A1A1A", "#CBCACA"],
  ["#434343", "#E2E0DD"],
] as const;

function ProductCard({
  product,
  index,
  wishlisted,
  onToggleWishlist,
}: {
  product: ProductView;
  index: number;
  wishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}) {
  const [selectedSwatch, setSelectedSwatch] = useState<number | null>(null);

  const primary =
    product.images.find((image) => image.is_primary) ?? product.images[0];
  const orderedImages = primary
    ? [primary, ...product.images.filter((image) => image.id !== primary.id)]
    : [];

  const activeImage =
    selectedSwatch !== null && orderedImages[selectedSwatch]
      ? orderedImages[selectedSwatch]
      : orderedImages[0];
  const hoverImage =
    selectedSwatch === null && orderedImages.length > 1
      ? orderedImages[1]
      : undefined;

  const palette = SWATCH_PALETTES[index % SWATCH_PALETTES.length];
  const swatches =
    orderedImages.length > 1
      ? orderedImages
          .slice(0, 3)
          .map((_, idx) => palette[idx] ?? SWATCH_PALETTES[0][idx] ?? "#888888")
      : palette;

  return (
    <article className="group flex flex-col min-w-0">
      <div
        className="relative w-full aspect-[5/4] rounded-[10px] overflow-hidden bg-[#D5D3CF]"
        data-cursor="view-more"
      >
        {activeImage ? (
          <Image
            src={activeImage.image_url}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 94vw"
            className="object-cover object-[center_18%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-xs font-medium tracking-wider uppercase text-black/45">
            Image coming soon
          </div>
        )}

        {hoverImage && (
          <Image
            src={hoverImage.image_url}
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 94vw"
            className="object-cover object-[center_18%] opacity-0 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-[1.03] pointer-events-none"
          />
        )}

        {product.stock === 0 && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-white uppercase">
            Sold out
          </span>
        )}

        <button
          type="button"
          aria-pressed={wishlisted}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          onClick={() => onToggleWishlist(product.id)}
          className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#111111] backdrop-blur-xs transition-all duration-200 hover:bg-white hover:scale-105 cursor-pointer"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlisted ? "fill-[#111111] text-[#111111]" : "text-[#111111]"
            }`}
            strokeWidth={1.75}
          />
        </button>
      </div>

      <div className="mt-3 flex flex-col">
        <h3 className="text-[13.5px] sm:text-[14px] font-medium text-[#111111] leading-snug truncate">
          {product.name}
        </h3>
        <p className="mt-0.5 text-[13.5px] sm:text-[14px] font-normal text-[#262626] leading-snug">
          {formatPrice(product.price)}
        </p>

        <div
          className="mt-2.5 flex items-center gap-2"
          role="group"
          aria-label={`${product.name} color options`}
        >
          {swatches.map((color, swatchIndex) => {
            const isSelected = selectedSwatch === swatchIndex;
            return (
              <button
                key={`${product.id}-swatch-${swatchIndex}`}
                type="button"
                aria-label={`Select style ${swatchIndex + 1} for ${product.name}`}
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedSwatch((current) =>
                    current === swatchIndex ? null : swatchIndex
                  )
                }
                style={{ backgroundColor: color }}
                className={`h-3.5 w-3.5 rounded-full border border-black/10 transition-transform duration-150 hover:scale-110 cursor-pointer ${
                  isSelected
                    ? "ring-1 ring-black/60 ring-offset-2 ring-offset-[#ECEAE7]"
                    : ""
                }`}
              />
            );
          })}
        </div>
      </div>
    </article>
  );
}

export default function ProductSection() {
  const [products, setProducts] = useState<ProductView[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [wishlistedIds, setWishlistedIds] = useState<Set<string>>(
    () => new Set()
  );

  const load = useCallback((signal?: AbortSignal) => {
    return fetch("/api/products", {
      cache: "no-store",
      signal,
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Unable to load collection");
        }

        const data: ProductView[] = await response.json();
        setProducts(data);
        setError(false);
      })
      .catch(() => {
        if (!signal?.aborted) {
          setError(true);
        }
      })
      .finally(() => {
        if (!signal?.aborted) {
          setLoading(false);
        }
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);

    const refresh = () => {
      if (document.visibilityState === "visible") {
        void load(controller.signal);
      }
    };

    document.addEventListener("visibilitychange", refresh);

    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [load]);

  const toggleWishlist = useCallback((id: string) => {
    setWishlistedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const visibleProducts = showAll ? products : products.slice(0, 4);

  return (
    <section
      id="shop"
      className="w-full bg-[#ECEAE7] text-[#111111] py-14 sm:py-16 lg:py-20 px-6 sm:px-10 lg:px-14"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-7">
          <h2 className="text-[22px] sm:text-[26px] lg:text-[28px] font-bold tracking-[-0.015em] text-[#111111] uppercase font-sans leading-none">
            BEST OF ATTIRE
          </h2>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="group inline-flex items-center gap-2 text-[11px] sm:text-[12px] font-bold tracking-[0.06em] text-[#111111] uppercase hover:opacity-65 transition-opacity cursor-pointer"
          >
            <span>{showAll && products.length > 4 ? "SHOW LESS" : "VIEW ALL"}</span>
            <span
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </button>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div
            role="status"
            aria-label="Loading collection"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
          >
            {[0, 1, 2, 3].map((slot) => (
              <div key={slot} className="flex flex-col">
                <div className="w-full aspect-[5/4] rounded-[10px] bg-black/8 animate-pulse" />
                <div className="mt-3 h-4 w-3/5 rounded bg-black/8 animate-pulse" />
                <div className="mt-1.5 h-4 w-1/4 rounded bg-black/8 animate-pulse" />
                <div className="mt-2.5 flex gap-2">
                  <span className="h-3.5 w-3.5 rounded-full bg-black/10 animate-pulse" />
                  <span className="h-3.5 w-3.5 rounded-full bg-black/10 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <p role="alert" className="py-8 text-sm text-[#333333]">
            We couldn&apos;t load the collection.{" "}
            <button
              type="button"
              className="font-semibold text-[#111111] underline underline-offset-4 hover:opacity-70 cursor-pointer"
              onClick={() => void load()}
            >
              Try again
            </button>
          </p>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <p className="py-8 text-sm text-[#555555]">
            Our next collection is on its way.
          </p>
        )}

        {/* Product Grid */}
        {!loading && !error && visibleProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                wishlisted={wishlistedIds.has(product.id)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
