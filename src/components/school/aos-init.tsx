'use client'

import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

export function AosInit() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      delay: 50,
      mirror: false,
    })
  }, [])

  return null
}

export function refreshAos() {
  if (typeof window !== 'undefined') {
    setTimeout(() => {
      AOS.refreshHard()
    }, 100)
  }
}
