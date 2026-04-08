import { useState } from 'react'
import { motion } from 'framer-motion'
import GradientBg from './ui/GradientBg'
import Typewriter from './ui/Typewriter'
import RouteLines from './ui/RouteLines'

interface OpeningProps {
  year: number
  logoUrl: string
}

export default function Opening({ year, logoUrl }: OpeningProps) {
  const [firstDone, setFirstDone] = useState(false)

  return (
    <GradientBg variant="hero">
      <RouteLines variant="sparse" className="opacity-40" />

      {/* Floating gradient blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-onfly-400/5 blur-[120px] animate-float-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-onfly-500/5 blur-[100px] animate-float-medium" />

      {/* Onfly watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src={logoUrl}
          alt="Onfly"
          className="w-[40vw] max-w-[600px] opacity-[0.04] select-none brightness-200"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {/* Logo */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="flex items-center gap-3">
            <img
              src={logoUrl}
              alt="Onfly"
              className="h-8 brightness-200"
            />
            <span className="text-lg font-semibold text-white/80 tracking-wide">Wrapped {year}</span>
          </div>
        </motion.div>

        <div className="max-w-4xl space-y-6">
          <Typewriter
            text={`${year} foi um ano de movimento.`}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
            speed={50}
            delay={800}
            onComplete={() => setFirstDone(true)}
          />

          {firstDone && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <p className="text-xl sm:text-2xl md:text-3xl text-onfly-200/70 font-light leading-relaxed">
                A Onfly conectou pessoas, cidades e decisoes.
              </p>
            </motion.div>
          )}
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 1 }}
        >
          <span className="text-xs text-white/40 uppercase tracking-widest">Role para explorar</span>
          <motion.svg
            className="w-5 h-5 text-onfly-400 animate-scroll-indicator"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </motion.svg>
        </motion.div>
      </div>
    </GradientBg>
  )
}
