import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
  type PortableTextMarkComponentProps,
} from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import { urlFor } from "@/sanity/lib/image";
import {
  PRODUCT_BY_SLUG_QUERY,
  PRODUCT_SLUGS_QUERY,
} from "@/sanity/lib/queries";

type ProductImage = {
  _key?: string;
  asset?: { _id: string } | null;
  alt?: string | null;
  hotspot?: unknown;
  crop?: unknown;
};

type ProductDetail = {
  _id: string;
  name?: string | null;
  productCode?: string | null;
  shortDescription?: string | null;
  description?: PortableTextBlock[] | null;
  slug?: string | null;
  category?: { title?: string | null } | null;
  diameterInch?: number | null;
  airflowPerformance?: {
    _key: string;
    windSpeed?: number;
    airflowCapacity?: number;
  }[] | null;
  material?: string | null;
  adaptorDiameterInch?: number | null;
  adaptorMaterial?: string | null;
  fanSystem?: string | null;
  headMaterial?: string | null;
  weightKg?: number | null;
  technicalSpecifications?: {
    _key: string;
    name?: string;
    value?: string;
    unit?: string;
  }[] | null;
  mainImage?: ProductImage | null;
  gallery?: ProductImage[] | null;
  brochureUrl?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
};

async function getProduct(slug: string) {
  "use cache";
  const { data } = await sanityFetch({
    query: PRODUCT_BY_SLUG_QUERY,
    params: { slug },
  });
  return data as ProductDetail | null;
}

async function getProductSlugs() {
  "use cache";
  const { data } = await sanityFetch({ query: PRODUCT_SLUGS_QUERY });
  return data as { slug?: string | null }[];
}

export async function generateStaticParams() {
  const products = await getProductSlugs();
  return products.flatMap(({ slug }) => (slug ? [{ slug }] : []));
}

export async function generateMetadata({
  params,
}: PageProps<"/produk/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) return { title: "Produk tidak ditemukan" };

  const title = product.seoTitle || product.name || "Produk MAJTER";
  const description =
    product.seoDescription ||
    product.shortDescription ||
    "Detail produk turbin ventilator MAJTER.";
  const imageUrl = getImageUrl(product.mainImage, 1200);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                ...(product.mainImage?.alt ? { alt: product.mainImage.alt } : {}),
              },
            ],
          }
        : {}),
    },
  };
}

function getImageUrl(image?: ProductImage | null, width = 1100) {
  if (!image?.asset) return null;
  return urlFor(image).width(width).fit("max").url();
}

const descriptionComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => <p>{children}</p>,
    h1: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="pt-2 text-2xl font-bold tracking-[-0.04em] text-[#171918]">{children}</h2>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="pt-2 text-xl font-bold tracking-[-0.04em] text-[#171918]">{children}</h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="pt-2 text-lg font-bold tracking-[-0.04em] text-[#171918]">{children}</h3>
    ),
    h4: ({ children }: { children?: React.ReactNode }) => (
      <h4 className="pt-2 font-bold text-[#171918]">{children}</h4>
    ),
    h5: ({ children }: { children?: React.ReactNode }) => (
      <h5 className="pt-2 font-semibold text-[#171918]">{children}</h5>
    ),
    h6: ({ children }: { children?: React.ReactNode }) => (
      <h6 className="pt-2 font-semibold text-[#171918]">{children}</h6>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-2 border-[#E45B32] pl-4 text-black/55">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="list-disc space-y-2 pl-5">{children}</ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="list-decimal space-y-2 pl-5">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
    number: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => <strong>{children}</strong>,
    em: ({ children }: { children?: React.ReactNode }) => <em>{children}</em>,
    link: ({
      children,
      value,
    }: PortableTextMarkComponentProps) => {
      const href = typeof value?.href === "string" ? value.href : "";
      const isSafeHref = /^(https?:\/\/|mailto:|tel:|#|\/(?!\/))/i.test(href);

      if (!isSafeHref) return <>{children}</>;

      const isExternal = /^https?:\/\//i.test(href);
      return (
        <a
          href={href}
          className="underline decoration-[#E45B32]/60 underline-offset-4 transition-colors hover:text-[#E45B32]"
          {...(isExternal ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        >
          {children}
        </a>
      );
    },
  },
} satisfies PortableTextComponents;

function RichDescription({ blocks }: { blocks: PortableTextBlock[] }) {
  return (
    <div className="space-y-5 text-sm leading-7 text-black/65">
      <PortableText value={blocks} components={descriptionComponents} />
    </div>
  );
}

function SpecificationRow({ label, value }: { label: string; value?: string | number | null }) {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="flex justify-between gap-6 border-b border-black/10 py-4 text-sm">
      <dt className="text-black/50">{label}</dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  );
}

export default function ProductPage({
  params,
}: PageProps<"/produk/[slug]">) {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#171918]">
      <header className="border-b border-black/10 px-6 py-5 lg:px-12">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold tracking-[-0.08em]">
            MAJTER<span className="text-[#E45B32]">.</span>
          </Link>
          <Link href="/#produk" className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/55 transition-colors hover:text-[#E45B32]">
            ← Kembali ke produk
          </Link>
        </nav>
      </header>

      <Suspense fallback={<ProductDetailFallback />}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}

function ProductDetailFallback() {
  return (
    <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-12 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20" role="status" aria-label="Memuat detail produk">
      <div className="aspect-[4/5] animate-pulse bg-[#EAEAE5] motion-reduce:animate-none" />
      <div className="space-y-5 lg:py-8">
        <div className="h-3 w-32 animate-pulse bg-black/10 motion-reduce:animate-none" />
        <div className="h-20 max-w-lg animate-pulse bg-black/10 motion-reduce:animate-none" />
        <div className="h-24 animate-pulse bg-black/5 motion-reduce:animate-none" />
      </div>
    </div>
  );
}

async function ProductContent({
  params,
}: {
  params: PageProps<"/produk/[slug]">["params"];
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const productName = product.name || "Produk MAJTER";
  const mainImageUrl = getImageUrl(product.mainImage);
  const gallery = (product.gallery || []).filter((image) => getImageUrl(image, 700));
  const specifications = [
    { label: "Diameter", value: product.diameterInch ? `${product.diameterInch} inci` : null },
    { label: "Material", value: product.material },
    { label: "Sistem kipas", value: product.fanSystem },
    { label: "Material kepala", value: product.headMaterial },
    { label: "Diameter adaptor", value: product.adaptorDiameterInch ? `${product.adaptorDiameterInch} inci` : null },
    { label: "Material adaptor", value: product.adaptorMaterial },
    { label: "Berat", value: product.weightKg ? `${product.weightKg} kg` : null },
  ];

  return (
      <article className="mx-auto max-w-[1440px] px-6 py-12 lg:px-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#EAEAE5]">
              {mainImageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mainImageUrl} alt={product.mainImage?.alt || ""} loading="eager" decoding="async" className="h-full w-full object-contain" />
              ) : (
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/40">Gambar produk belum tersedia</div>
              )}
              <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.16em] text-black/45">MAJTER / PRODUCT DETAIL</span>
            </div>

            {gallery.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-4">
                {gallery.map((image, index) => {
                  const imageUrl = getImageUrl(image, 700);
                  if (!imageUrl) return null;
                  return (
                    <div key={image._key || index} className="aspect-square overflow-hidden bg-[#EAEAE5]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imageUrl} alt={image.alt || ""} loading="lazy" decoding="async" className="h-full w-full object-contain p-2" />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:py-8">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#E45B32]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">{product.category?.title || "Turbin Ventilator"}</span>
            </div>
            <h1 className="text-[clamp(2.75rem,5vw,5.75rem)] font-extrabold leading-[0.9] tracking-[-0.075em]">{productName}</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-black/55">{product.shortDescription || "Solusi ventilasi udara untuk kebutuhan bangunan dan industri."}</p>

            <div className="mt-10 border-y border-black/15 py-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/40">Kode Produk</p>
              <p className="mt-2 text-sm font-bold">{product.productCode || "Informasi tersedia melalui konsultasi"}</p>
            </div>

            {product.description?.length ? (
              <section className="mt-10">
                <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.14em]">Tentang Produk</h2>
                <RichDescription blocks={product.description} />
              </section>
            ) : null}

            {product.brochureUrl && (
              <a href={product.brochureUrl} target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-4 bg-[#E45B32] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#171918]">
                Unduh brosur <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>

        <section className="mt-20 grid gap-12 border-t border-black/15 pt-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">01 / Spesifikasi</p>
            <h2 className="mb-5 text-3xl font-extrabold tracking-[-0.06em]">DATA TEKNIS</h2>
            {specifications.some((item) => item.value) || product.technicalSpecifications?.length || product.airflowPerformance?.length ? (
              <dl>
                {specifications.map((item) => <SpecificationRow key={item.label} {...item} />)}
                {product.technicalSpecifications?.map((item) => (
                  <SpecificationRow key={item._key} label={item.name || "Spesifikasi"} value={[item.value, item.unit].filter(Boolean).join(" ")} />
                ))}
              </dl>
            ) : (
              <p className="text-sm leading-7 text-black/50">Spesifikasi teknis akan tersedia segera.</p>
            )}
          </div>

          <div>
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">02 / Performa</p>
            <h2 className="mb-5 text-3xl font-extrabold tracking-[-0.06em]">PERFORMA ALIRAN UDARA</h2>
            {product.airflowPerformance?.length ? (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-black/20 font-mono text-[9px] uppercase tracking-[0.12em] text-black/45">
                      <th className="py-3 pr-4 font-normal">Kecepatan angin</th>
                      <th className="py-3 text-right font-normal">Kapasitas aliran udara</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.airflowPerformance.map((row) => (
                      <tr key={row._key} className="border-b border-black/10">
                        <td className="py-4 pr-4">{row.windSpeed ?? "—"} m/s</td>
                        <td className="py-4 text-right font-semibold">{row.airflowCapacity?.toLocaleString("id-ID") ?? "—"} m³/jam</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm leading-7 text-black/50">Data performa belum tersedia.</p>
            )}
          </div>
        </section>
      </article>
  );
}
