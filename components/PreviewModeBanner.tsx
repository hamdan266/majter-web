export default function PreviewModeBanner({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <aside
      role="status"
      className="flex flex-wrap items-center justify-between gap-3 bg-[#171918] px-6 py-3 text-[#F7F7F4] lg:px-12"
    >
      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#E45B32]">
        PREVIEW MODE — DRAFT CONTENT
      </span>
      <form action="/api/draft-mode/disable" method="post">
        <button
          type="submit"
          className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#E45B32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E45B32] motion-reduce:transition-none"
        >
          Keluar dari Preview
        </button>
      </form>
    </aside>
  );
}
