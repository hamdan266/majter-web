import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
  type PortableTextMarkComponentProps,
} from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import { PORTFOLIO_PROJECT_BY_SLUG_PREVIEW_QUERY, PORTFOLIO_PROJECT_BY_SLUG_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { ProjectCategory } from "@/sanity/schemaTypes/projectCategoryOptions";
import PreviewModeBanner from "@/components/PreviewModeBanner";

type ProjectImage = {
  _key?: string;
  asset?: { _id: string } | null;
  alt?: string | null;
  caption?: string | null;
  hotspot?: unknown;
  crop?: unknown;
};

type PortfolioProject = {
  _id: string;
  title: string;
  slug?: string | null;
  excerpt?: string | null;
  projectCategory?: ProjectCategory | null;
  description?: PortableTextBlock[] | null;
  location?: string | null;
  projectDate?: string | null;
  coverImage?: ProjectImage | null;
  gallery?: ProjectImage[] | null;
  products?: {
    _id: string;
    name?: string | null;
    productCode?: string | null;
    slug?: string | null;
  }[] | null;
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    openGraphImage?: ProjectImage | null;
  } | null;
};

type PortfolioPerspective = "published" | "drafts";

async function getPortfolioProject(slug: string, perspective: PortfolioPerspective) {
  "use cache";
  const query = perspective === "drafts" ? PORTFOLIO_PROJECT_BY_SLUG_PREVIEW_QUERY : PORTFOLIO_PROJECT_BY_SLUG_QUERY;
  const { data } = await sanityFetch({
    query,
    params: { slug },
    perspective,
    stega: false,
  });
  return data as PortfolioProject | null;
}

function getImageUrl(image?: ProjectImage | null, width = 1400) {
  if (!image?.asset) return null;
  return urlFor(image).width(width).fit("max").url();
}

function formatDate(date?: string | null) {
  if (!date) return null;
  const parsedDate = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsedDate.getTime())) return null;
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(parsedDate);
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const project = await getPortfolioProject(slug, isEnabled ? "drafts" : "published");

  if (!project) return { title: "Proyek tidak ditemukan", robots: { index: false, follow: false } };

  const title = project.seo?.metaTitle || project.title;
  const description = project.seo?.metaDescription || project.excerpt || "Dokumentasi proyek instalasi Turbin Ventilator MAJTER.";
  const imageUrl = getImageUrl(project.seo?.openGraphImage || project.coverImage, 1200);

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                ...(project.seo?.openGraphImage?.alt || project.coverImage?.alt
                  ? { alt: project.seo?.openGraphImage?.alt || project.coverImage?.alt || undefined }
                  : {}),
              },
            ],
          }
        : {}),
    },
  };
}

const richTextComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => <p>{children}</p>,
    h1: ({ children }: { children?: React.ReactNode }) => <h2 className="pt-2 text-2xl font-bold tracking-[-0.04em]">{children}</h2>,
    h2: ({ children }: { children?: React.ReactNode }) => <h2 className="pt-2 text-xl font-bold tracking-[-0.04em]">{children}</h2>,
    h3: ({ children }: { children?: React.ReactNode }) => <h3 className="pt-2 text-lg font-bold tracking-[-0.04em]">{children}</h3>,
    blockquote: ({ children }: { children?: React.ReactNode }) => <blockquote className="border-l-2 border-[#E45B32] pl-4 text-black/55">{children}</blockquote>,
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => <ul className="list-disc space-y-2 pl-5">{children}</ul>,
    number: ({ children }: { children?: React.ReactNode }) => <ol className="list-decimal space-y-2 pl-5">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
    number: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => <strong>{children}</strong>,
    em: ({ children }: { children?: React.ReactNode }) => <em>{children}</em>,
    link: ({ children, value }: PortableTextMarkComponentProps) => {
      const href = typeof value?.href === "string" ? value.href : "";
      const isSafeHref = /^(https?:\/\/|mailto:|tel:|#|\/(?!\/))/i.test(href);
      if (!isSafeHref) return <>{children}</>;
      const isExternal = /^https?:\/\//i.test(href);
      return (
        <a href={href} className="underline decoration-[#E45B32]/60 underline-offset-4 hover:text-[#E45B32]" {...(isExternal ? { target: "_blank", rel: "noreferrer noopener" } : {})}>
          {children}
        </a>
      );
    },
  },
} satisfies PortableTextComponents;

function ProjectFallback() {
  return (
    <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-12 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20" role="status" aria-label="Memuat detail proyek">
      <div className="aspect-[4/3] animate-pulse bg-[#EAEAE5] motion-reduce:animate-none" />
      <div className="space-y-5 lg:py-8">
        <div className="h-3 w-32 animate-pulse bg-black/10 motion-reduce:animate-none" />
        <div className="h-20 max-w-lg animate-pulse bg-black/10 motion-reduce:animate-none" />
        <div className="h-24 animate-pulse bg-black/5 motion-reduce:animate-none" />
      </div>
    </div>
  );
}

export default function PortfolioProjectPage({ params }: PageProps<"/portfolio/[slug]">) {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#171918]">
      <header className="border-b border-black/10 px-6 py-5 lg:px-12">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold tracking-[-0.08em]">MAJTER<span className="text-[#E45B32]">.</span></Link>
          <Link href="/portfolio" className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/55 transition-colors hover:text-[#E45B32]">Kembali ke portfolio</Link>
        </nav>
      </header>
      <Suspense fallback={<ProjectFallback />}>
        <PortfolioProjectContent params={params} />
      </Suspense>
    </main>
  );
}

async function PortfolioProjectContent({ params }: { params: PageProps<"/portfolio/[slug]">["params"] }) {
  const { isEnabled } = await draftMode();
  const { slug } = await params;
  const project = await getPortfolioProject(slug, isEnabled ? "drafts" : "published");
  if (!project) notFound();

  const coverUrl = getImageUrl(project.coverImage);
  const gallery = (project.gallery || [])
    .map((image) => ({ image, url: getImageUrl(image, 1000) }))
    .filter((item): item is { image: ProjectImage; url: string } => Boolean(item.url));
  const products = (project.products || []).filter((product) => product?._id);
  const date = formatDate(project.projectDate);

  const isDemo = project.title.startsWith("DEMO —");

  return (
    <>
      <PreviewModeBanner enabled={isEnabled} />
      <article className="mx-auto max-w-[1440px] px-6 py-12 lg:px-12 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#EAEAE5] p-3 sm:p-6">
            {coverUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={coverUrl} alt={project.coverImage?.alt || ""} width={1400} height={1050} fetchPriority="high" decoding="async" className="h-full w-full object-contain" />
            ) : (
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/40">Foto proyek belum tersedia</div>
            )}
            <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.16em] text-black/45">MAJTER / PROJECT DOCUMENTATION</span>
            {isDemo ? (
              <span className="absolute right-5 top-5 bg-[#E45B32] px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                DEMO / SIMULASI
              </span>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-5 lg:py-6">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[#E45B32]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">
              Portfolio / {project.projectCategory || "Kategori belum ditetapkan"}
            </span>
          </div>
          <h1 className="text-[clamp(2.75rem,5vw,5.75rem)] font-extrabold leading-[0.9] tracking-[-0.075em]">{project.title}</h1>
          {project.excerpt ? <p className="mt-7 max-w-xl text-base leading-7 text-black/55">{project.excerpt}</p> : null}

          {project.location || date ? (
            <dl className="mt-10 border-y border-black/15">
              {project.location ? <div className="flex justify-between gap-6 border-b border-black/10 py-4 text-sm"><dt className="text-black/50">Lokasi</dt><dd className="text-right font-semibold">{project.location}</dd></div> : null}
              {date ? <div className="flex justify-between gap-6 py-4 text-sm"><dt className="text-black/50">Tanggal proyek</dt><dd className="text-right font-semibold">{date}</dd></div> : null}
            </dl>
          ) : null}
        </div>
      </div>

      {project.description?.length ? (
        <section className="mt-16 max-w-4xl border-t border-black/15 pt-10 sm:mt-20" aria-labelledby="project-description-heading">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">Dokumentasi / Detail</p>
          <h2 id="project-description-heading" className="sr-only">Deskripsi proyek</h2>
          <div className="space-y-5 text-sm leading-7 text-black/65">
            <PortableText value={project.description} components={richTextComponents} />
          </div>
        </section>
      ) : null}

      {gallery.length ? (
        <section className="mt-16 border-t border-black/15 pt-10 sm:mt-20" aria-labelledby="project-gallery-heading">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">01 / Galeri</p>
          <h2 id="project-gallery-heading" className="mb-8 text-3xl font-extrabold tracking-[-0.06em]">DOKUMENTASI VISUAL</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map(({ image, url }, index) => (
              <figure key={image._key || index}>
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#EAEAE5] p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt={image.alt || ""} width={1000} height={750} loading="lazy" decoding="async" className="h-full w-full object-contain" />
                </div>
                {image.caption ? <figcaption className="mt-3 text-xs leading-5 text-black/55">{image.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {products.length ? (
        <section className="mt-16 border-t border-black/15 pt-10 sm:mt-20" aria-labelledby="project-products-heading">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">Produk terkait</p>
          <h2 id="project-products-heading" className="mb-6 text-3xl font-extrabold tracking-[-0.06em]">PRODUK MAJTER</h2>
          <ul className="flex flex-wrap gap-3">
            {products.map((product) => (
              <li key={product._id}>
                {product.slug ? (
                  <Link href={`/produk/${product.slug}`} className="inline-flex items-center gap-3 border border-black/15 px-4 py-3 text-sm font-semibold transition-colors hover:border-[#E45B32] hover:text-[#E45B32]">
                    {product.name || product.productCode || "Lihat produk"}
                    <span aria-hidden="true">↗</span>
                  </Link>
                ) : (
                  <span className="inline-flex border border-black/15 px-4 py-3 text-sm font-semibold">{product.name || product.productCode}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className="mt-16 border-t border-black/15 pt-8">
        <Link href="/portfolio" className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.14em] text-black/55 transition-colors hover:text-[#E45B32]">← Kembali ke semua proyek</Link>
      </div>
      </article>
    </>
  );
}
