
'use client'

import { useRef, useEffect, type ReactNode } from 'react'
import gsap from 'gsap'

type FadeInDirection = 'up' | 'down' | 'left' | 'right' | 'none'

interface FadeInProps {
   children: ReactNode
   direction?: FadeInDirection
   duration?: number
   delay?: number
   distance?: number
   className?: string
}

export default function FadeIn({
   children,
   direction = 'up',
   duration = 0.8,
   delay = 0,
   distance = 40,
   className = '',
}: FadeInProps) {
   const elementRef = useRef<HTMLDivElement>(null)

   useEffect(() => {
      const element = elementRef.current

      if (!element) return

      const prefersReducedMotion = window.matchMedia(
         '(prefers-reduced-motion: reduce)'
      ).matches

      if (prefersReducedMotion) return

      const directions = {
         up: { x: 0, y: distance },
         down: { x: 0, y: -distance },
         left: { x: distance, y: 0 },
         right: { x: -distance, y: 0 },
         none: { x: 0, y: 0 },
      }

      const animation = gsap.fromTo(
         element,
         {
            opacity: 0,
            ...directions[direction],
         },
         {
            opacity: 1,
            x: 0,
            y: 0,
            duration,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
         }
      )

      return () => {
         animation.kill()
      }
   }, [direction, duration, delay, distance])

   return (
      <div ref={elementRef} className={className}>
         {children}
      </div>
   )
}
