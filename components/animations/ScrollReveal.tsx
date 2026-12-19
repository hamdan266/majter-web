
'use client'

import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface ScrollRevealProps {
   children: ReactNode
   direction?: 'up' | 'down' | 'left' | 'right'
   duration?: number
   delay?: number
   distance?: number
   start?: string
   className?: string
   once?: boolean
}

export default function ScrollReveal({
   children,
   direction = 'up',
   duration = 0.9,
   delay = 0,
   distance = 50,
   start = 'top 85%',
   className = '',
   once = true,
}: ScrollRevealProps) {
   const elementRef = useRef<HTMLDivElement>(null)

   useGSAP(() => {
      const element = elementRef.current

      if (!element) return

      const prefersReducedMotion = window.matchMedia(
         '(prefers-reduced-motion: reduce)'
      ).matches

      if (prefersReducedMotion) return

      const isMobile = window.matchMedia('(max-width: 639px)').matches
      const animationDistance = isMobile ? Math.min(distance, 12) : distance
      const animationDuration = isMobile ? Math.min(duration, 0.55) : duration

      const directions = {
         up: { x: 0, y: animationDistance },
         down: { x: 0, y: -animationDistance },
         left: { x: animationDistance, y: 0 },
         right: { x: -animationDistance, y: 0 },
      }

      gsap.fromTo(
         element,
         {
            opacity: 0,
            ...directions[direction],
         },
         {
            opacity: 1,
            x: 0,
            y: 0,
            duration: animationDuration,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
               trigger: element,
               start,
               toggleActions: once
                  ? 'play none none none'
                  : 'play none none reverse',
            },
         }
      )

   }, {
      scope: elementRef,
      dependencies: [direction, duration, delay, distance, start, once],
      revertOnUpdate: true,
   })

   return (
      <div ref={elementRef} className={className}>
         {children}
      </div>
   )
}
