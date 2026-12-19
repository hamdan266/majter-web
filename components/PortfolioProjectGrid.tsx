'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import ScrollReveal from '@/components/animations/ScrollReveal'
import { PROJECT_CATEGORIES, type ProjectCategory } from '@/sanity/schemaTypes/projectCategoryOptions'

export type PortfolioProjectCardData = {
  _id: string
  title: string
  slug: string
  excerpt?: string | null
  projectCategory?: ProjectCategory | null
  location?: string | null
  projectDate?: string | null
  isDemo?: boolean
  coverImageUrl?: string | null
  coverImageAlt?: string | null
}

const editorialColumns = [
  'lg:col-span-8',
  'lg:col-span-4 lg:mt-28',
  'lg:col-span-5',
  'lg:col-span-7 lg:mt-16',
]

const editorialRatios = [
  'aspect-[4/3]',
  'aspect-[4/5]',
  'aspect-[5/4]',
  'aspect-[16/10]',
]

function formatDate(date?: string | null) {
  if (!date) return null
  const parsedDate = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsedDate.getTime())) return null
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'UTC' }).format(parsedDate)
}

export default function PortfolioProjectGrid({ projects }: { projects: PortfolioProjectCardData[] }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | null>(null)
  const availableCategories = PROJECT_CATEGORIES.filter((category) =>
    projects.some((project) => project.projectCategory === category),
  )
  const visibleProjects = activeCategory
    ? projects.filter((project) => project.projectCategory === activeCategory)
    : projects

  return (
    <>
      {availableCategories.length > 0 ? (
        <div className="-mx-6 mb-10 overflow-x-auto px-6 pb-2 lg:mx-0 lg:px-0" role="group" aria-label="Filter kategori proyek">
          <div className="flex w-max gap-2">
            <button
              type="button"
              aria-pressed={activeCategory === null}
              onClick={() => setActiveCategory(null)}
              className={`shrink-0 border px-4 py-3 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45B32] motion-reduce:transition-none ${activeCategory === null ? 'border-[#E45B32] bg-[#E45B32] text-white' : 'border-white/20 text-white/60 hover:border-[#E45B32] hover:text-white'}`}
            >
              All Projects
            </button>
            {availableCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 border px-4 py-3 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E45B32] motion-reduce:transition-none ${activeCategory === category ? 'border-[#E45B32] bg-[#E45B32] text-white' : 'border-white/20 text-white/60 hover:border-[#E45B32] hover:text-white'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {visibleProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
          {visibleProjects.map((project, index) => (
            <ScrollReveal
              key={project._id}
              className={`group min-w-0 ${editorialColumns[index % editorialColumns.length]}`}
              direction="up"
              distance={18}
              duration={0.65}
              delay={Math.min(index * 0.08, 0.24)}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E45B32]"
                aria-label={`Lihat dokumentasi proyek ${project.title}`}
              >
                <div className={`relative overflow-hidden bg-[#D8D8D2] ${editorialRatios[index % editorialRatios.length]}`}>
                  {project.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.coverImageUrl}
                      alt={project.coverImageAlt || ''}
                      width={1600}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[linear-gradient(to_right,#17191812_1px,transparent_1px),linear-gradient(to_bottom,#17191812_1px,transparent_1px)] bg-[size:36px_36px] font-mono text-[9px] uppercase tracking-[0.16em] text-black/45">
                      Foto proyek belum tersedia
                    </div>
                  )}
                  <span className="absolute left-4 top-4 bg-[#171918]/85 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white">
                    {String(index + 1).padStart(2, '0')} / MAJTER
                  </span>
                  {project.isDemo ? (
                    <span className="absolute right-4 top-4 bg-[#E45B32] px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                      DEMO / SIMULASI
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#E45B32]">
                    {project.projectCategory || 'Kategori belum ditetapkan'}
                  </p>
                  <ArrowUpRight size={16} aria-hidden="true" className="text-white/50 transition-[transform,color] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E45B32] motion-reduce:transition-none" />
                </div>
                <h3 className="mt-4 text-xl font-bold leading-tight tracking-[-0.04em] text-[#F7F7F4] transition-colors duration-300 ease-out group-hover:text-[#E45B32] group-focus-within:text-[#E45B32] motion-reduce:transition-none sm:text-2xl">
                  {project.title}
                </h3>
                {project.excerpt ? <p className="mt-3 max-w-xl text-sm leading-6 text-white/55">{project.excerpt}</p> : null}
                {project.location || project.projectDate ? (
                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
                    {project.location ? <span>{project.location}</span> : null}
                    {formatDate(project.projectDate) ? <span>{formatDate(project.projectDate)}</span> : null}
                  </p>
                ) : null}
              </Link>
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <div className="border border-white/15 bg-white/[0.03] px-6 py-14 sm:px-10 sm:py-16" role="status">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#E45B32]">Arsip proyek</p>
          <h3 className="mt-4 max-w-2xl text-2xl font-bold tracking-[-0.04em] text-[#F7F7F4] sm:text-3xl">
            Belum ada proyek pada kategori ini.
          </h3>
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className="mt-6 border-b border-[#E45B32] pb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#E45B32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E45B32]"
          >
            Tampilkan semua proyek
          </button>
        </div>
      )}
    </>
  )
}
