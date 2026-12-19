import { ArrowUpRight } from "lucide-react";

const whatsappUrl = "https://wa.me/6289656351051";

export default function ContactSection() {
  return (
    <section id="kontak" className="bg-[#E45B32] px-6 py-20 text-white lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-9 bg-white/70" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">Hubungi MAJTER</span>
          </div>
          <h2 className="max-w-4xl text-[clamp(2.75rem,6vw,6.5rem)] font-extrabold leading-[0.9] tracking-[-0.075em]">
            SIAP MENATA<br />SIRKULASI UDARA?
          </h2>
          <p className="mt-7 max-w-lg text-sm leading-7 text-white/75">
            Ceritakan kebutuhan ventilasi bangunan Anda. Tim MAJTER siap membantu membahas solusi yang sesuai.
          </p>
        </div>

        <div className="lg:col-span-4 lg:justify-self-end">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-full items-center justify-between gap-8 bg-[#171918] px-6 py-5 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#171918] sm:w-auto"
          >
            Konsultasi via WhatsApp
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-white/65">CV Adam Jaya · MAJTER Turbin Ventilator</p>
        </div>
      </div>
    </section>
  );
}
