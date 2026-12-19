'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export type ProductCatalogCard = {
  _id: string
  name?: string | null
  productCode?: string | null
  shortDescription?: string | null
  diameterInch?: number | null
  slug?: string | null
  category?: { title?: string | null; slug?: string | null } | null
  imageUrl?: string | null
  imageAlt?: string | null
}

function categoryKey(product: ProductCatalogCard) {
  return product.category?.slug || product.category?.title || null
}

export default function ProductCatalogResults({ products }: { products: ProductCatalogCard[] }) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const categories = Array.from(
    new Map(
      products.flatMap((product) => {
        const title = product.category?.title
        const key = categoryKey(product)
        return title && key ? [[key, title] as const] : []
      }),
    ),
  )
  const visibleProducts = activeCategory
    ? products.filter((product) => categoryKey(product) === activeCategory)
    : products

  return (
    <>
      {categories.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter kategori produk">
          <button
            type="button"
            aria-pressed={activeCategory === null}
            onClick={() => setActiveCategory(null)}
            className={`border px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45B32] ${activeCategory === null ? 'border-[#171918] bg-[#171918] text-white' : 'border-black/15 text-black/55 hover:border-[#E45B32] hover:text-[#E45B32]'}`}
          >
            Semua
          </button>
          {categories.map(([key, title]) => (
            <button
              key={key}
              type="button"
              aria-pressed={activeCategory === key}
              onClick={() => setActiveCategory(key)}
              className={`border px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45B32] ${activeCategory === key ? 'border-[#171918] bg-[#171918] text-white' : 'border-black/15 text-black/55 hover:border-[#E45B32] hover:text-[#E45B32]'}`}
            >
              {title}
            </button>
          ))}
        </div>
      )}

      {visibleProducts.length > 0 ? (
        <div className={`grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 ${visibleProducts.length === 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
          {visibleProducts.map((product, index) => {
            const productName = product.name || 'Produk MAJTER'
            const content = (
              <>
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#EAEAE5] p-3 sm:p-5">
                  {product.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.imageUrl}
                      alt={product.imageAlt || ''}
                      loading="lazy"
                      decoding="async"
                      width={900}
                      height={1100}
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[linear-gradient(to_right,#1719180C_1px,transparent_1px),linear-gradient(to_bottom,#1719180C_1px,transparent_1px)] bg-[size:32px_32px] text-black/35">
                      <span className="h-24 w-24 rounded-full border border-black/15" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em]">
                        Gambar belum tersedia
                      </span>
                    </div>
                  )}
                  <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.16em] text-black/50">
                    {String(index + 1).padStart(2, '0')} / MAJTER
                  </span>
                </div>

                <div className="border-b border-black/15 py-5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#E45B32]">
                    {product.category?.title || 'Turbin Ventilator'}
                  </p>
                  <h3 className="mt-2 text-xl font-bold tracking-[-0.04em]">
                    {productName}
                  </h3>
                  <p className="mt-2 line-clamp-2 min-h-12 max-w-md text-sm leading-6 text-black/55">
                    {product.shortDescription || 'Informasi produk dapat ditanyakan kepada tim MAJTER.'}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-between gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-[0.12em] text-black/45">
                    {product.diameterInch ? <span>Diameter / {product.diameterInch} inci</span> : null}
                    {product.productCode ? <span>Kode / {product.productCode}</span> : null}
                  </div>
                </div>

                {product.slug ? (
                  <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#171918] transition-colors group-hover:text-[#E45B32]">
                    Lihat detail produk
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                ) : null}
              </>
            )

            return product.slug ? (
              <Link
                key={product._id}
                href={`/produk/${product.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E45B32]"
                aria-label={`Lihat detail ${productName}`}
              >
                {content}
              </Link>
            ) : (
              <article key={product._id} className="group block">
                {content}
              </article>
            )
          })}
        </div>
      ) : (
        <div className="border border-dashed border-black/20 bg-[#EAEAE5]/50 px-6 py-16 text-center" role="status">
          <p className="text-lg font-semibold tracking-[-0.03em]">Tidak ada produk pada kategori ini.</p>
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className="mt-4 border-b border-[#E45B32] pb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#171918] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45B32]"
          >
            Tampilkan semua produk
          </button>
        </div>
      )}
    </>
  )
}
