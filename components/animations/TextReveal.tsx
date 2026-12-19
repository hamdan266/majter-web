
'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface TextRevealProps {
   text: string
   duration?: number
   stagger?: number
   delay?: number
   y?: number
   className?: string
}

export default function TextReveal({
   text,
   duration = 0.8,
   stagger = 0.12,
   delay = 0,
   y = 40,
   className = '',
}: TextRevealProps) {
   const containerRef = useRef<HTMLSpanElement>(null)

   useEffect(() => {
      const container = containerRef.current

      if (!container) return

      const words = container.querySelectorAll('.text-reveal-word')

      const prefersReducedMotion = window.matchMedia(
         '(prefers-reduced-motion: reduce)'
      ).matches

      if (prefersReducedMotion) return

      const animation = gsap.fromTo(
         words,
         {
            opacity: 0,
            y,
         },
         {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            delay,
            ease: 'power3.out',
         }
      )

      return () => {
         animation.kill()
      }
   }, [text, duration, stagger, delay, y])

   return (
      <span
         ref={containerRef}
         className={className}
         aria-label={text}
      >
         {text.split(' ').map((word, index) => (
            <span
               key={`${word}-${index}`}
               className="text-reveal-word inline-block"
               aria-hidden="true"
            >
               {word}
               {index < text.split(' ').length - 1 ? '\u00A0' : ''}
            </span>
         ))}
      </span>
   )
}
