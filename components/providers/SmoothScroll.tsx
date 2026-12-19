
'use client'

import { Suspense, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface SmoothScrollProps {
   children: React.ReactNode
}

function SmoothScrollController() {
   const pathname = usePathname()

   useEffect(() => {
      // Jangan jalankan smooth scroll di Sanity Studio
      if (pathname.startsWith('/studio')) return

      // Hormati preferensi reduced motion
      const prefersReducedMotion = window.matchMedia(
         '(prefers-reduced-motion: reduce)'
      )

      if (prefersReducedMotion.matches) return

      gsap.registerPlugin(ScrollTrigger)

      const lenis = new Lenis({
         duration: 1.2,
         smoothWheel: true,
         wheelMultiplier: 1,
         touchMultiplier: 1,
      })

      const handleScroll = () => {
         ScrollTrigger.update()
      }

      lenis.on('scroll', handleScroll)

      const updateLenis = (time: number) => {
         lenis.raf(time * 1000)
      }

      gsap.ticker.add(updateLenis)
      gsap.ticker.lagSmoothing(0)

      return () => {
         gsap.ticker.remove(updateLenis)
         lenis.off('scroll', handleScroll)
         lenis.destroy()
      }
   }, [pathname])

   return null
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
   return (
      <>
         <Suspense fallback={null}>
            <SmoothScrollController />
         </Suspense>

         {children}
      </>
   )
}
