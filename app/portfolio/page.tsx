import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import PortfolioProjectGrid, { type PortfolioProjectCardData } from "@/components/PortfolioProjectGrid";
import FadeIn from "@/components/animations/FadeIn";
import ScrollReveal from "@/components/animations/ScrollReveal";
import TextReveal from "@/components/animations/TextReveal";
import PreviewModeBanner from "@/components/PreviewModeBanner";
import { sanityFetch } from "@/sanity/lib/live";
import { PORTFOLIO_PROJECTS_PREVIEW_QUERY, PORTFOLIO_PROJECTS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { ProjectCategory } from "@/sanity/schemaTypes/projectCategoryOptions";

type PortfolioImage = {
  asset?: { _id: string } | null;
  alt?: string | null;
  hotspot?: unknown;
  crop?: unknown;
};

type PortfolioProjectRecord = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  projectCategory?: ProjectCategory | null;
  location?: string | null;
  projectDate?: string | null;
  coverImage?: PortfolioImage | null;
};

type PortfolioPerspective = "published" | "drafts";

async function getPortfolioPerspective(): Promise<PortfolioPerspective> {
  const { isEnabled } = await draftMode();
  return isEnabled ? "drafts" : "published";
}

async function getPortfolioProjects(perspective: PortfolioPerspective) {
  "use cache";
  const query = perspective === "drafts" ? PORTFOLIO_PROJECTS_PREVIEW_QUERY : PORTFOLIO_PROJECTS_QUERY;
  const { data } = await sanityFetch({ query, perspective, stega: false });
  const projects = data as PortfolioProjectRecord[];

  return projects.map((project): PortfolioProjectCardData => ({
    _id: project._id,
    title: project.title,
    slug: project.slug,
    excerpt: project.excerpt,
    projectCategory: project.projectCategory,
    location: project.location,
    projectDate: project.projectDate,
    isDemo: project.title.startsWith("DEMO —"),
    coverImageAlt: project.coverImage?.alt,
    coverImageUrl: project.coverImage?.asset
      ? urlFor(project.coverImage).width(1600).height(1200).fit("crop").url()
      : null,
  }));
}

function PortfolioHeroArtworkFallback() {
  return (
    <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#171918] p-6 text-[#F7F7F4] sm:min-h-[380px] sm:p-9 lg:p-12">
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F7F7F41A_1px,transparent_1px),linear-gradient(to_bottom,#F7F7F41A_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute -right-20 -top-24 h-[28rem] w-[28rem] rounded-full border border-white/20" />
        <div className="absolute -right-4 -top-8 h-[22rem] w-[22rem] rounded-full border border-[#E45B32]/70" />
        <div className="absolute right-12 top-12 h-[15rem] w-[15rem] rounded-full border border-white/20" />
      </div>
      <p className="relative font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">Field notes / Ventilation systems</p>
      <p className="relative max-w-xl text-[clamp(1.5rem,4vw,3.5rem)] font-bold leading-[0.95] tracking-[-0.06em]">
        RUANG KERJA.<br /><span className="text-[#E45B32]">CATATAN NYATA.</span>
      </p>
    </div>
  );
}

async function PortfolioHeroArtwork() {
  const perspective = await getPortfolioPerspective();
  const project = (await getPortfolioProjects(perspective)).find((item) => item.coverImageUrl);
  if (!project?.coverImageUrl) return <PortfolioHeroArtworkFallback />;

  return (
    <Link href={`/portfolio/${project.slug}`} className="group relative block min-h-[300px] overflow-hidden bg-[#171918] text-[#F7F7F4] sm:min-h-[380px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={project.coverImageUrl} alt={project.coverImageAlt || ""} width={1600} height={1200} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:transition-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#171918]/90 via-[#171918]/10 to-[#171918]/35" />
      <span className="absolute left-6 top-6 font-mono text-[9px] uppercase tracking-[0.18em] text-white/75 sm:left-9 sm:top-9">
        {project.projectCategory || "Kategori belum ditetapkan"} / Project documentation
      </span>
      {project.isDemo ? (
        <span className="absolute right-6 top-6 bg-[#E45B32] px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white sm:right-9 sm:top-9">
          DEMO / SIMULASI
        </span>
      ) : null}
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-5 sm:bottom-9 sm:left-9 sm:right-9">
        <h2 className="max-w-3xl text-[clamp(1.75rem,5vw,4.5rem)] font-bold leading-[0.9] tracking-[-0.06em]">{project.title}</h2>
        <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-[#E45B32]" />
      </div>
    </Link>
  );
}

function PortfolioHero() {
  return (
    <section className="bg-[#F7F7F4] px-6 pb-16 pt-16 text-[#171918] sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24">
      <div className="mx-auto max-w-[1440px]">
        <FadeIn className="mb-8 flex items-center gap-3" duration={0.55} distance={12}>
          <span className="h-px w-9 bg-[#E45B32]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">MAJTER / PROJECT ARCHIVE</span>
        </FadeIn>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="text-[clamp(3.5rem,10vw,9.5rem)] font-extrabold leading-[0.82] tracking-[-0.09em] lg:col-span-8">
            <TextReveal text="PORTFOLIO" className="inline-block" duration={0.7} stagger={0.05} delay={0.08} y={16} />
            <br />
            <TextReveal text="PROJECT." className="inline-block text-[#E45B32]" duration={0.7} stagger={0.05} delay={0.16} y={16} />
          </h1>
          <FadeIn className="max-w-lg lg:col-span-4 lg:pb-2" duration={0.55} delay={0.82} distance={14}>
            <p className="text-sm leading-7 text-black/60 lg:text-base">
              Arsip dokumentasi proyek instalasi Turbin Ventilator MAJTER. Setiap catatan disajikan dari informasi yang tersedia untuk proyek tersebut.
            </p>
          </FadeIn>
        </div>

        <div className="mt-14 grid gap-px bg-[#171918] lg:mt-20 lg:grid-cols-12">
          <FadeIn className="lg:col-span-8" duration={0.7} delay={0.22} distance={16}>
            <Suspense fallback={<PortfolioHeroArtworkFallback />}>
              <PortfolioHeroArtwork />
            </Suspense>
          </FadeIn>
          <FadeIn className="flex min-h-36 flex-col justify-between bg-[#D8D8D2] p-6 text-[#171918] sm:min-h-44 sm:p-8 lg:col-span-4" duration={0.6} delay={0.32} distance={12}>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-black/50">Documentation first</p>
            <p className="max-w-xs text-sm leading-6 text-black/65">
              Foto, informasi proyek, dan detail yang tersedia dikelola melalui Sanity CMS.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ProjectIntroduction() {
  return (
    <section className="bg-[#F7F7F4] px-6 py-16 text-[#171918] sm:py-20 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-8 border-t border-black/15 pt-8 md:grid-cols-12 md:gap-12">
        <ScrollReveal className="md:col-span-3" distance={14} duration={0.6}>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">Tentang arsip</p>
        </ScrollReveal>
        <ScrollReveal className="md:col-span-9" distance={14} duration={0.6} delay={0.08}>
          <div>
            <h2 className="max-w-5xl text-[clamp(2rem,5vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.07em]">
              Dokumentasi instalasi, <span className="text-black/35">disusun dengan konteks dan detail.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-sm leading-7 text-black/55 sm:text-base">
              Arsip ini menjadi ruang untuk melihat dokumentasi proyek MAJTER berdasarkan materi yang dipublikasikan.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

async function PortfolioProjects() {
  const perspective = await getPortfolioPerspective();
  const projects = await getPortfolioProjects(perspective);

  if (!projects.length) {
    return (
      <ScrollReveal distance={14} duration={0.6}>
        <div className="grid gap-8 border border-white/15 bg-white/[0.03] p-6 sm:p-10 lg:grid-cols-12 lg:items-end lg:p-12" role="status">
          <div className="lg:col-span-8">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#E45B32]">Project archive / Menunggu dokumentasi</p>
            <h3 className="mt-5 max-w-3xl text-[clamp(2rem,5vw,4rem)] font-bold leading-[0.92] tracking-[-0.065em] text-[#F7F7F4]">
              Dokumentasi proyek sedang dipersiapkan.
            </h3>
          </div>
          <p className="text-sm leading-6 text-white/50 lg:col-span-4">
            Proyek akan ditampilkan setelah dokumentasi dan materi aktual tersedia di CMS.
          </p>
        </div>
      </ScrollReveal>
    );
  }

  return <PortfolioProjectGrid projects={projects} />;
}

function ProjectsFallback() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12" aria-hidden="true">
      <div className="aspect-4/3 animate-pulse bg-white/10 motion-reduce:animate-none sm:col-span-2 lg:col-span-8" />
      <div className="aspect-4/3 animate-pulse bg-white/10 motion-reduce:animate-none lg:col-span-4" />
      <div className="aspect-4/3 animate-pulse bg-white/10 motion-reduce:animate-none lg:col-span-5" />
    </div>
  );
}

function PortfolioCTA() {
  return (
    <section className="bg-[#E45B32] px-6 py-16 text-white sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto flex max-w-1440px flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <ScrollReveal distance={16} duration={0.6}>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">Hubungi MAJTER</p>
            <h2 className="mt-4 max-w-3xl text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold leading-[0.88] tracking-[-0.075em]">
              DISKUSIKAN<br />KEBUTUHAN ANDA.
            </h2>
          </div>
        </ScrollReveal>
        <ScrollReveal distance={14} duration={0.55} delay={0.08}>
          <Link href="/#kontak" className="group inline-flex items-center gap-5 bg-[#171918] px-6 py-5 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-white hover:text-[#171918] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171918] motion-reduce:transition-none">
            Konsultasi dengan MAJTER
            <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

function PortfolioFooter() {
  return (
    <footer className="bg-[#171918] px-6 py-8 text-[#F7F7F4] lg:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <ScrollReveal distance={12} duration={0.55} start="top bottom">
          <Link href="/" className="text-xl font-extrabold tracking-[-0.08em]">
            MAJTER<span className="text-[#E45B32]">.</span>
          </Link>
        </ScrollReveal>
        <ScrollReveal distance={12} duration={0.55} delay={0.08} start="top bottom">
          <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-white/45">CV Adam Jaya / Turbin Ventilator</p>
        </ScrollReveal>
        <ScrollReveal distance={12} duration={0.55} delay={0.16} start="top bottom">
          <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.13em] text-white/60">
            <Link href="/" className="transition-colors hover:text-[#E45B32] motion-reduce:transition-none">Beranda</Link>
            <Link href="/#produk" className="transition-colors hover:text-[#E45B32] motion-reduce:transition-none">Produk</Link>
            <Link href="/#kontak" className="transition-colors hover:text-[#E45B32] motion-reduce:transition-none">Kontak</Link>
          </nav>
        </ScrollReveal>
      </div>
    </footer>
  );
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F4] text-[#171918]">
      <header className="border-b border-black/10 px-6 py-5 lg:px-12">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between" aria-label="Navigasi portfolio">
          <Link href="/" className="text-2xl font-extrabold tracking-[-0.08em]">
            MAJTER<span className="text-[#E45B32]">.</span>
          </Link>
          <Link href="/" className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/55 transition-colors hover:text-[#E45B32]">
            Kembali ke beranda.
          </Link>
        </nav>
      </header>

      <Suspense fallback={null}>
        <PortfolioPreviewIndicator />
      </Suspense>

      <PortfolioHero />
      <ProjectIntroduction />

      <section id="project-archive" className="bg-[#171918] px-6 py-16 text-[#F7F7F4] sm:py-20 lg:px-12 lg:py-28" aria-labelledby="project-archive-heading">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 grid gap-6 border-b border-white/15 pb-8 md:grid-cols-12 md:items-end">
            <ScrollReveal className="md:col-span-8" distance={16} duration={0.6}>
              <div>
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">MAJTER / Case files</p>
                <h2 id="project-archive-heading" className="text-[clamp(2.5rem,7vw,6.5rem)] font-extrabold leading-[0.86] tracking-[-0.08em]">
                  ARSIP<br /><span className="text-white/35">PROYEK.</span>
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal className="md:col-span-4 md:justify-self-end" distance={14} duration={0.55} delay={0.08}>
              <p className="font-mono text-[9px] uppercase leading-6 tracking-[0.12em] text-white/40">
                Dokumentasi / Instalasi<br />Turbin Ventilator MAJTER
              </p>
            </ScrollReveal>
          </div>
          <Suspense fallback={<ProjectsFallback />}>
            <PortfolioProjects />
          </Suspense>
        </div>
      </section>

      <PortfolioCTA />
      <PortfolioFooter />
    </main>
  );
}

async function PortfolioPreviewIndicator() {
  const { isEnabled } = await draftMode();
  return <PreviewModeBanner enabled={isEnabled} />;
}

export const metadata: Metadata = {
  title: "Portfolio Project",
  description: "Dokumentasi proyek instalasi Turbin Ventilator MAJTER.",
};
