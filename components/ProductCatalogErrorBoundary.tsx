'use client'

import { catchError, type ErrorInfo } from 'next/error'

function ProductCatalogErrorFallback(
  _props: object,
  { retry }: ErrorInfo,
) {
  return (
    <section id="produk" className="bg-[#F7F7F4] px-6 py-24 text-[#171918] lg:px-12 lg:py-32" role="alert">
      <div className="mx-auto max-w-[1440px] border border-black/15 px-6 py-12 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">
          Katalog Produk
        </p>
        <h2 className="mt-4 text-2xl font-bold tracking-[-0.04em]">
          Katalog belum dapat dimuat.
        </h2>
        <p className="mt-2 text-sm text-black/55">
          Silakan coba kembali beberapa saat lagi.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-6 bg-[#171918] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#E45B32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45B32]"
        >
          Coba lagi
        </button>
      </div>
    </section>
  )
}

export default catchError(ProductCatalogErrorFallback)
