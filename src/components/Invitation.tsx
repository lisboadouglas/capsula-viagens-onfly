import { useState } from 'react'
import { motion } from 'framer-motion'
import GradientBg from './ui/GradientBg'
import Typewriter from './ui/Typewriter'
import RouteLines from './ui/RouteLines'
import type { RetrospectiveData } from '../data/types'

interface InvitationProps {
  cta: RetrospectiveData['cta']
}

export default function Invitation({ cta }: InvitationProps) {
  const [firstDone, setFirstDone] = useState(false)
  const [secondDone, setSecondDone] = useState(false)

  return (
    <GradientBg variant="cta">
      <RouteLines variant="converge" className="opacity-30" />

      {/* Energetic gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-onfly-400/10 blur-[200px] animate-pulse-glow pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20 text-center">
        <div className="max-w-3xl space-y-8">
          <Typewriter
            text={cta.lineOne}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            speed={45}
            onComplete={() => setFirstDone(true)}
          />

          {firstDone && (
            <Typewriter
              text={cta.lineTwo}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-onfly-400 leading-tight"
              speed={55}
              delay={500}
              onComplete={() => setSecondDone(true)}
            />
          )}

          {secondDone && (
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* Primary CTA */}
              <motion.a
                href="#"
                className="relative inline-flex items-center justify-center px-10 py-5 text-lg font-semibold text-white rounded-pill overflow-hidden group"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-onfly-400 via-onfly-500 to-onfly-400 bg-[length:200%_100%] animate-[gradientShift_3s_ease_infinite] rounded-pill" />
                {/* Glow */}
                <div className="absolute inset-0 rounded-pill shadow-[0_0_40px_rgba(12,147,245,0.4)] group-hover:shadow-[0_0_60px_rgba(12,147,245,0.6)] transition-shadow duration-500" />
                <span className="relative z-10">{cta.primaryLabel}</span>
              </motion.a>

              {/* Secondary CTA */}
              <motion.a
                href="#"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white/80 rounded-pill border border-white/20 hover:border-white/40 hover:text-white hover:bg-white/5 transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {cta.secondaryLabel}
              </motion.a>
            </motion.div>
          )}
        </div>
      </div>
    </GradientBg>
  )
}
