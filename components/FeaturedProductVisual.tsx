import Image from "next/image";
import { sanityFetch } from "@/sanity/lib/live";
import { FEATURED_PRODUCT_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import FeaturedProductMotion from "@/components/animations/FeaturedProductMotion";

type FeaturedProduct = {
  _id: string;
  name?: string | null;
  productCode?: string | null;
  shortDescription?: string | null;
  slug?: string | null;
  category?: string | null;
  mainImage?: {
    asset?: { _id: string } | null;
    alt?: string | null;
    hotspot?: unknown;
    crop?: unknown;
  } | null;
};

function ProductStudy({ product }: { product?: FeaturedProduct | null }) {
  const imageUrl = product?.mainImage?.asset
    ? urlFor(product.mainImage).width(1000).height(1200).fit("crop").url()
    : null;

  return (
    <FeaturedProductMotion>
      <div className="relative flex h-[min(430px,92vw)] w-[min(430px,92vw)] items-center justify-center sm:h-[480px] sm:w-[480px]">
        <div className="absolute h-[90%] w-[90%] rounded-full border border-black/10" />
        <div className="absolute h-[72%] w-[72%] rounded-full border border-black/10" />
        <div className="absolute h-[54%] w-[54%] rounded-full border border-black/10" />
        <div
          data-product-highlight
          aria-hidden="true"
          className="pointer-events-none absolute h-[62%] w-[62%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0)_72%)] opacity-50"
        />

        <div data-float-layer className="absolute inset-0 flex items-center justify-center">
          {imageUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-product-art
                src={imageUrl}
                alt={product?.mainImage?.alt || product?.name || "Produk unggulan MAJTER"}
                className="relative z-10 h-[82%] w-[72%] object-contain mix-blend-multiply"
                fetchPriority="high"
              />
              <Image
                data-wireframe
                src="/images/turbine-wireframe.png"
                alt=""
                aria-hidden="true"
                width={1254}
                height={1254}
                className="pointer-events-none absolute z-20 h-[76%] w-[84%] object-contain opacity-0 mix-blend-screen"
              />
              <div className="absolute bottom-[5%] left-[8%] z-30 max-w-[75%] border-l-2 border-[#E45B32] bg-[#F7F7F4]/90 px-4 py-3 backdrop-blur-sm">
                <p data-engineering-label className="font-mono text-[8px] uppercase tracking-[0.16em] text-black/45">
                  {product?.category || "Produk Unggulan"}
                  {product?.productCode ? ` / ${product.productCode}` : ""}
                </p>
                <p className="mt-1 line-clamp-2 text-sm font-bold leading-5 tracking-[-0.03em] text-[#171918]">
                  {product?.name || "Produk MAJTER"}
                </p>
              </div>
            </>
          ) : (
            <div data-product-art className="relative flex h-[45%] w-[45%] items-center justify-center rounded-full border-[14px] border-[#C8C9C3] bg-gradient-to-br from-white via-[#D9DAD4] to-[#A5A69F] shadow-[0_25px_70px_rgba(0,0,0,0.18)]">
              <div className="absolute inset-[12%] rounded-full border-[5px] border-[#858780]" />
              <div className="absolute inset-[26%] rounded-full border border-black/20 bg-[#E45B32] shadow-inner" />
              <div className="h-[17%] w-[17%] rounded-full border-4 border-[#73756E] bg-[#EAEAE5]" />
              <div className="absolute -left-[30%] h-px w-[160%] bg-black/20" />
              <div className="absolute -top-[30%] h-[160%] w-px bg-black/20" />
            </div>
          )}
        </div>

        <div data-engineering-marker className="absolute right-[10%] top-[17%] h-5 w-5 rounded-full bg-[#E45B32] shadow-[0_0_30px_rgba(228,91,50,0.5)]" />
        <div data-engineering-marker className="absolute bottom-[15%] left-[10%] h-2 w-2 rounded-full bg-[#171918]" />

        <div data-tech-panel className="absolute bottom-[16%] right-[2%] z-30 hidden w-[112px] border border-white/70 bg-[#171918] p-1.5 text-white shadow-xl sm:block">
          <Image
            src="/images/turbine-exploded-view.png"
            alt="Ilustrasi susunan komponen turbin ventilator"
            width={1254}
            height={1254}
            className="h-[48px] w-full object-cover object-center opacity-90"
          />
          <p data-engineering-label className="mt-1 font-mono text-[6px] uppercase tracking-[0.1em] text-white/70">
            Assembly / Study
          </p>
          <Image
            src="/images/turbine-orthographic.png"
            alt="Ilustrasi tampak teknis turbin ventilator"
            width={1254}
            height={1254}
            className="mt-1 h-[30px] w-full border-t border-white/20 object-cover object-center opacity-80"
          />
          <p data-engineering-label className="mt-1 font-mono text-[6px] uppercase tracking-[0.1em] text-white/55">
            Projection / Study
          </p>
        </div>
      </div>
    </FeaturedProductMotion>
  );
}

export function FeaturedProductVisualFallback() {
  return <ProductStudy />;
}

export default async function FeaturedProductVisual() {
  "use cache";

  const { data } = await sanityFetch({ query: FEATURED_PRODUCT_QUERY });
  const product = data as FeaturedProduct | null;

  return <ProductStudy product={product} />;
}
