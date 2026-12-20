
import { Suspense } from 'react'
import Link from 'next/link'
import FadeIn from '@/components/animations/FadeIn'
import TextReveal from '@/components/animations/TextReveal'
import ProductCatalog, { ProductCatalogFallback } from '@/components/ProductCatalog'
import AboutSection from '@/components/AboutSection'
import ContactSection from '@/components/ContactSection'
import MobileNavigation from '@/components/MobileNavigation'
import FeaturedProductVisual, { FeaturedProductVisualFallback } from '@/components/FeaturedProductVisual'
import ProductCatalogErrorBoundary from '@/components/ProductCatalogErrorBoundary'

const navigation = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Produk', href: '#produk' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Kontak', href: '#kontak' },
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F7F4] text-[#171918]">

      {/* NAVBAR */}
      <header className="relative z-50 border-b border-black/10 bg-[#F7F7F4]">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-12">

          {/* Logo */}
          <a
            href="#beranda"
            className="text-2xl font-extrabold tracking-[-0.08em]"
          >
            MAJTER<span className="text-[#E45B32]">.</span>
          </a>

          {/* Navigation */}
          <div className="hidden items-center gap-10 md:flex">
            {navigation.map((item) => (
              item.href.startsWith('/') ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/55 transition-colors duration-300 hover:text-[#E45B32]"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/55 transition-colors duration-300 hover:text-[#E45B32]"
                >
                  {item.label}
                </a>
              )
            ))}
          </div>

          <MobileNavigation />

          {/* CTA */}
          <a
            href="#kontak"
            className="group hidden items-center gap-3 bg-[#171918] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#E45B32] md:flex"
          >
            Konsultasi
            <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="beranda"
        className="mx-auto grid min-h-\[680px\] max-w-\[1440px\] grid-cols-1 lg:grid-cols-12"
      >

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col justify-center px-6 py-20 lg:col-span-6 lg:px-12 lg:py-28">

          <FadeIn direction="up" delay={0.1}>
            <div className="mb-9 flex items-center gap-3">
              <span className="h-px w-9 bg-[#E45B32]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">
                Industrial Ventilation Solutions
              </span>
            </div>
          </FadeIn>

          <h1 className="max-w-3xl text-[clamp(3.5rem,7vw,7.5rem)] font-extrabold leading-[0.88] tracking-[-0.075em]">
            <TextReveal
              text="BETTER AIR."
              duration={0.9}
              stagger={0.12}
              y={45}
            />
            <br />
            <span className="text-[#E45B32]">
              <TextReveal
                text="BETTER SPACE."
                duration={0.9}
                stagger={0.12}
                delay={0.25}
                y={45}
              />
            </span>
          </h1>

          <FadeIn direction="up" delay={0.5}>
            <p className="mt-9 max-w-md text-sm leading-7 text-black/55 sm:text-base">
              Solusi ventilasi udara berbasis turbin untuk mendukung
              sirkulasi udara yang lebih optimal pada bangunan rumah huni,
              komersial maupun lingkungan industri.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.65}>
            <div className="mt-10 flex flex-wrap items-center gap-5">

              <a
                href="#produk"
                className="group flex items-center gap-5 bg-[#E45B32] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#171918]"
              >
                Jelajahi Produk
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>

              <a
                href="#tentang"
                className="border-b border-black/30 pb-2 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 hover:border-[#E45B32] hover:text-[#E45B32]"
              >
                Tentang MAJTER.
              </a>

            </div>
          </FadeIn>

          {/* Technical Information */}
          <FadeIn direction="up" delay={0.8}>
            <div className="mt-16 grid max-w-lg grid-cols-3 border-t border-black/15 pt-5">

              <div>
                <p className="font-mono text-[10px] text-black/35">
                  CATEGORY
                </p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-wider">
                  Ventilation
                </p>
              </div>

              <div className="border-l border-black/15 pl-5">
                <p className="font-mono text-[10px] text-black/35">
                  PRODUCT
                </p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-wider">
                  Turbin Fan
                </p>
              </div>

              <div className="border-l border-black/15 pl-5">
                <p className="font-mono text-[10px] text-black/35">
                  BRAND
                </p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-wider">
                  MAJTER
                </p>
              </div>

            </div>
          </FadeIn>
        </div>

        {/* Hero Visual */}
        <div className="relative flex min-h-[480px] items-center justify-center overflow-hidden bg-[#EAEAE5] lg:col-span-6 lg:min-h-full">

          {/* Background Details */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1719180C_1px,transparent_1px),linear-gradient(to_bottom,#1719180C_1px,transparent_1px)] bg-[size:40px_40px]" />
          </div>

          <div className="absolute left-8 top-8 font-mono text-[9px] uppercase tracking-[0.2em] text-black/40">
            MAJTER / PRODUCT STUDY 001
          </div>

          <div className="absolute right-8 top-8 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E45B32]" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-black/40">
              Engineering Series
            </span>
          </div>

          <Suspense fallback={<FeaturedProductVisualFallback />}>
            <FeaturedProductVisual />
          </Suspense>

          {/* Bottom Information */}
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-black/10 px-8 py-5">
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-black/45">
              Precision / Performance
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#E45B32]">
              001 — MAJTER
            </span>
          </div>

        </div>
      </section>

      <ProductCatalogErrorBoundary>
        <Suspense fallback={<ProductCatalogFallback />}>
          <ProductCatalog />
        </Suspense>
      </ProductCatalogErrorBoundary>

      <AboutSection />

      <ContactSection />

    </main>
  )
}
