"use client";

export default function PortfolioError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen bg-[#F7F7F4] px-6 py-24 text-[#171918] lg:px-12">
      <div className="mx-auto max-w-3xl border border-black/15 px-6 py-12 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E45B32]">Portfolio MAJTER</p>
        <h1 className="mt-4 text-2xl font-bold tracking-[-0.04em]">Dokumentasi belum dapat dimuat.</h1>
        <p className="mt-2 text-sm text-black/55">Silakan coba kembali beberapa saat lagi.</p>
        <button type="button" onClick={reset} className="mt-6 bg-[#171918] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#E45B32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45B32]">
          Coba lagi
        </button>
      </div>
    </main>
  );
}
