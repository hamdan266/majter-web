import { sanityFetch } from '@/sanity/lib/live'
import { FEATURED_PRODUCT_ENGINEERING_QUERY } from '@/sanity/lib/queries'

type EngineeringProduct = {
  _id: string
  name?: string | null
  productCode?: string | null
  diameterInch?: number | null
  airflowPerformance?: {
    _key: string
    windSpeed?: number | null
    airflowCapacity?: number | null
  }[] | null
  material?: string | null
  adaptorDiameterInch?: number | null
  adaptorMaterial?: string | null
  fanSystem?: string | null
  headMaterial?: string | null
  weightKg?: number | null
}

async function getFeaturedEngineeringProduct() {
  'use cache'

  const { data } = await sanityFetch({ query: FEATURED_PRODUCT_ENGINEERING_QUERY })
  return data as EngineeringProduct | null
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(value)
}

function SnapshotFallback({ message }: { message: string }) {
  return (
    <div className="mt-20 border-t border-white/15 pt-8 text-sm leading-6 text-white/55" role="status">
      {message}
    </div>
  )
}

export function EngineeringSnapshotFallback() {
  return (
    <div className="mt-20 border-t border-white/15 pt-8 motion-reduce:animate-none" aria-hidden="true">
      <div className="h-3 w-32 animate-pulse bg-white/10 motion-reduce:animate-none" />
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-20 animate-pulse bg-white/5 motion-reduce:animate-none" />
        ))}
      </div>
    </div>
  )
}

export default async function EngineeringSnapshot() {
  let product: EngineeringProduct | null

  try {
    product = await getFeaturedEngineeringProduct()
  } catch {
    return <SnapshotFallback message="Data engineering belum dapat dimuat saat ini." />
  }

  if (!product) {
    return <SnapshotFallback message="Data engineering produk unggulan belum tersedia." />
  }

  const specifications = [
    { label: 'Diameter turbin', value: product.diameterInch ? `${formatNumber(product.diameterInch)} inci` : null },
    { label: 'Sistem kipas', value: product.fanSystem },
    { label: 'Material', value: product.material },
    { label: 'Diameter adaptor', value: product.adaptorDiameterInch ? `${formatNumber(product.adaptorDiameterInch)} inci` : null },
    { label: 'Material adaptor', value: product.adaptorMaterial },
    { label: 'Material kepala', value: product.headMaterial },
    { label: 'Berat', value: product.weightKg ? `${formatNumber(product.weightKg)} kg` : null },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value))

  return (
    <section id="engineering" className="mt-20 border-t border-white/15 pt-10" aria-labelledby="engineering-heading">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">
            Engineering / Data Produk
          </p>
          <h3 id="engineering-heading" className="mt-4 text-3xl font-extrabold tracking-[-0.06em] sm:text-4xl">
            DATA TEKNIS
          </h3>
          <p className="mt-4 text-sm leading-6 text-white/55">
            {product.name || 'Produk unggulan MAJTER'}
            {product.productCode ? ` / ${product.productCode}` : ''}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-4">
          {specifications.map((item) => (
            <div key={item.label} className="min-h-24 bg-[#171918] p-4 sm:p-5">
              <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/40">
                {item.label}
              </dt>
              <dd className="mt-3 text-sm font-semibold text-[#F7F7F4]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {product.airflowPerformance?.length ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:items-end">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
              Performa / Aliran Udara
            </p>
            <p className="mt-2 text-sm text-white/65">Data pada kondisi kecepatan angin berikut</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {product.airflowPerformance.map((point) => (
              <div key={point._key} className="border-l border-[#E45B32] bg-white/[0.04] px-4 py-4 sm:px-5">
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/40">
                  Kecepatan angin
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {point.windSpeed == null ? '—' : `${formatNumber(point.windSpeed)} m/s`}
                </p>
                <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-white/40">
                  Kapasitas aliran
                </p>
                <p className="mt-1 text-lg font-bold tracking-[-0.03em] text-[#E45B32]">
                  {point.airflowCapacity == null ? '—' : `${formatNumber(point.airflowCapacity)} m³/jam`}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
