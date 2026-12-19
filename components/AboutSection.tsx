import Link from "next/link";
import { Suspense } from "react";
import EngineeringSnapshot, { EngineeringSnapshotFallback } from "@/components/EngineeringSnapshot";

const principles = [
  { number: "01", title: "Sirkulasi alami", description: "Mendukung pertukaran udara melalui pergerakan turbin ventilator." },
  { number: "02", title: "Dirancang fungsional", description: "Solusi ventilasi untuk kebutuhan bangunan komersial dan lingkungan industri." },
  { number: "03", title: "Fokus pada ruang", description: "Membantu menciptakan ruang yang terasa lebih nyaman untuk digunakan." },
];

export default function AboutSection() {
  return (
    <section id="tentang" className="relative overflow-hidden bg-[#171918] px-6 py-24 text-[#F7F7F4] lg:px-12 lg:py-32">
      <div className="pointer-events-none absolute -right-28 top-16 h-80 w-80 rounded-full border border-white/10 lg:h-[30rem] lg:w-[30rem]">
        <div className="absolute inset-[15%] rounded-full border border-white/10" />
        <div className="absolute inset-[30%] rounded-full border border-[#E45B32]/50" />
      </div>

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#E45B32]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Tentang MAJTER</span>
            </div>
            <h2 className="max-w-4xl text-[clamp(2.75rem,6vw,6.5rem)] font-extrabold leading-[0.9] tracking-[-0.075em]">
              UDARA BERGERAK.<br />
              <span className="text-[#E45B32]">RUANG BERNAFAS.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pt-16">
            <p className="text-lg leading-8 text-white/75">
              MAJTER adalah brand turbin ventilator dari CV Adam Jaya, produsen solusi ventilasi untuk bangunan komersial dan lingkungan industri di Indonesia.
            </p>
            <p className="mt-5 text-sm leading-7 text-white/50">
              Kami berfokus pada produk ventilasi berbasis turbin yang membantu mendukung sirkulasi udara alami di dalam ruang.
            </p>
            <Link href="#produk" className="group mt-8 inline-flex items-center gap-4 border-b border-white/30 pb-3 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors hover:border-[#E45B32] hover:text-[#E45B32]">
              Lihat katalog produk <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
            </Link>
          </div>
        </div>

        <div className="mt-20 grid border-t border-white/15 md:grid-cols-3">
          {principles.map((principle) => (
            <div key={principle.number} className="border-b border-white/15 py-7 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0">
              <span className="font-mono text-[10px] tracking-[0.15em] text-[#E45B32]">{principle.number}</span>
              <h3 className="mt-5 text-xl font-bold tracking-[-0.04em]">{principle.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-white/45">{principle.description}</p>
            </div>
          ))}
        </div>

        <Suspense fallback={<EngineeringSnapshotFallback />}>
          <EngineeringSnapshot />
        </Suspense>
      </div>
    </section>
  );
}
