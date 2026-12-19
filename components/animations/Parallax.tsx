
'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface ParallaxProps {
   children: ReactNode
   speed?: number
   direction?: 'up' | 'down'
   scrub?: number
   className?: string
}

export default function Parallax({
   children,
   speed = 0.2,
   direction = 'up',
   scrub = 1,
   className = '',
}: ParallaxProps) {
   const containerRef = useRef<HTMLDivElement>(null)
   const contentRef = useRef<HTMLDivElement>(null)

   useEffect(() => {
      const container = containerRef.current
      const content = contentRef.current

      if (!container || !content) return

      const prefersReducedMotion = window.matchMedia(
         '(prefers-reduced-motion: reduce)'
      ).matches

      if (prefersReducedMotion) return

      gsap.registerPlugin(ScrollTrigger)

      const movement = direction === 'up' ? -1 : 1
      const distance = window.innerHeight * speed * movement

      const animation = gsap.to(content, {
         y: distance,
         ease: 'none',
         scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub,
         },
      })

      return () => {
         animation.scrollTrigger?.kill()
         animation.kill()
      }
   }, [speed, direction, scrub])

   return (
      <div
         ref={containerRef}
         className={`overflow-hidden ${className}`}
      >
         <div ref={contentRef}>
            {children}
         </div>
      </div>
   )
}
