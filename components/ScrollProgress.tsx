'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress () {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return (
    <motion.div
      style={{ scaleX }}
      className='fixed left-0 top-0 z-[100] h-[2px] w-full origin-left bg-gradient-to-r from-lime to-violet'
    />
  )
}
