'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Produk', href: '#produk' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Kontak', href: '#kontak' },
]

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-11 w-11 items-center justify-center border border-black/15 text-[#171918] transition-colors hover:border-[#E45B32] hover:text-[#E45B32]"
      >
        {isOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Navigasi seluler"
          className="absolute left-0 right-0 top-full border-b border-black/10 bg-[#F7F7F4] px-6 py-5 shadow-lg lg:px-12"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col">
            {links.map((link) => (
              link.href.startsWith('/') ? (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="border-b border-black/10 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/65 transition-colors last:border-0 hover:text-[#E45B32]"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="border-b border-black/10 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black/65 transition-colors last:border-0 hover:text-[#E45B32]"
                >
                  {link.label}
                </a>
              )
            ))}
            <a
              href="#kontak"
              onClick={() => setIsOpen(false)}
              className="mt-4 flex items-center justify-center gap-3 bg-[#171918] px-5 py-4 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#E45B32]"
            >
              Konsultasi
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </div>
  )
}
