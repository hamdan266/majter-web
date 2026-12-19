'use client'

import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

export default function FeaturedProductMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!root.current) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const product = root.current.querySelector<HTMLElement>('[data-product-art]')
    const wireframe = root.current.querySelector<HTMLElement>('[data-wireframe]')
    const panel = root.current.querySelector<HTMLElement>('[data-tech-panel]')
    const labels = root.current.querySelectorAll<HTMLElement>('[data-engineering-label]')
    const markers = root.current.querySelectorAll<HTMLElement>('[data-engineering-marker]')
    const highlight = root.current.querySelector<HTMLElement>('[data-product-highlight]')
    const floatLayer = root.current.querySelector<HTMLElement>('[data-float-layer]')
    const isMobile = window.matchMedia('(max-width: 639px)').matches

    if (reducedMotion) return

    const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } })
    if (product) entrance.fromTo(product, { autoAlpha: 0, y: isMobile ? 12 : 22, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: isMobile ? 0.65 : 0.9 })
    if (wireframe) entrance.fromTo(wireframe, { autoAlpha: 0 }, { autoAlpha: 0.2, duration: 0.8 }, '-=0.55')
    if (panel) entrance.fromTo(panel, { autoAlpha: 0, x: 14 }, { autoAlpha: 1, x: 0, duration: 0.65 }, '-=0.5')
    if (labels.length) entrance.fromTo(labels, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 }, '-=0.35')
    if (markers.length) entrance.fromTo(markers, { autoAlpha: 0, scale: 0.65 }, { autoAlpha: 1, scale: 1, duration: 0.35, stagger: 0.1 }, '-=0.3')
    if (highlight) entrance.fromTo(highlight, { autoAlpha: 0.2 }, { autoAlpha: 0.55, duration: 1.1 }, '-=0.8')

    if (floatLayer) {
      gsap.to(floatLayer, {
        y: isMobile ? -3 : -7,
        duration: isMobile ? 5.5 : 3.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 0.8,
      })
    }

    return () => entrance.kill()
  }, { scope: root })

  return <div ref={root} className="contents">{children}</div>
}
