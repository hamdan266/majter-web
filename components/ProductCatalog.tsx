import { sanityFetch } from '@/sanity/lib/live'
import { PRODUCT_CATALOG_QUERY } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import ProductCatalogResults, { type ProductCatalogCard } from '@/components/ProductCatalogResults'

type ProductCatalogItem = ProductCatalogCard & {
  mainImage?: {
    asset?: { _id: string } | null
    alt?: string | null
    hotspot?: unknown
    crop?: unknown
  } | null
}

function getImageUrl(image: ProductCatalogItem['mainImage']) {
  if (!image?.asset) return null

  return urlFor(image).width(900).fit('max').url()
}

export default async function ProductCatalog() {
  'use cache'

  const { data } = await sanityFetch({ query: PRODUCT_CATALOG_QUERY })
  const products = data as ProductCatalogItem[]
  const productCards: ProductCatalogCard[] = products.map((product) => ({
    _id: product._id,
    name: product.name,
    productCode: product.productCode,
    shortDescription: product.shortDescription,
    diameterInch: product.diameterInch,
    slug: product.slug,
    category: product.category,
    imageUrl: getImageUrl(product.mainImage),
    imageAlt: product.mainImage?.alt,
  }))

  return (
    <section id="produk" className="bg-[#F7F7F4] px-6 py-24 text-[#171918] lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-black/15 pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#E45B32]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">
                Katalog Produk
              </span>
            </div>
            <h2 className="max-w-3xl text-[clamp(2.5rem,5vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.075em]">
              DIRANCANG UNTUK <span className="text-[#E45B32]">SIRKULASI.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-black/55">
            Solusi ventilasi turbin yang dirancang untuk menjaga aliran udara
            bangunan komersial dan industri.
          </p>
        </div>

        {productCards.length > 0 ? (
          <ProductCatalogResults products={productCards} />
        ) : (
          <div className="border border-dashed border-black/20 bg-[#EAEAE5]/50 px-6 py-16 text-center" role="status">
            <p className="text-lg font-semibold tracking-[-0.03em]">
              Produk sedang disiapkan.
            </p>
            <p className="mt-2 text-sm text-black/50">
              Silakan kembali lagi untuk melihat katalog produk MAJTER.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export function ProductCatalogFallback() {
  return (
    <section id="produk" className="bg-[#F7F7F4] px-6 py-24 text-[#171918] lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 border-b border-black/15 pb-8">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-[#E45B32]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50">
              Katalog Produk
            </span>
          </div>
          <h2 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.075em]">
            DIRANCANG UNTUK <span className="text-[#E45B32]">SIRKULASI.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 motion-reduce:animate-none">
          {[0, 1, 2].map((item) => (
            <div key={item} className="aspect-[4/5] animate-pulse bg-[#EAEAE5] motion-reduce:animate-none" />
          ))}
        </div>
      </div>
    </section>
  )
}
