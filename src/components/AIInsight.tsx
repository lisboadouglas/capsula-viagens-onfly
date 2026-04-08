import { motion } from 'framer-motion'
import GradientBg from './ui/GradientBg'
import ScrollReveal from './ui/ScrollReveal'
import Typewriter from './ui/Typewriter'
import { useInViewOnce } from '../hooks/useInViewOnce'
import type { RetrospectiveData } from '../data/types'

interface AIInsightProps {
  aiInsight: RetrospectiveData['aiInsight']
}

export default function AIInsight({ aiInsight }: AIInsightProps) {
  const [ref, isInView] = useInViewOnce(0.3)

  return (
    <GradientBg variant="ai">
      {/* Blue glow emanating from center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-onfly-400/[0.06] blur-[180px] animate-pulse-glow pointer-events-none" />

      <div
        ref={ref}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20"
      >
        <ScrollReveal className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-onfly-400/60 font-medium">
            Inteligencia Artificial
          </p>
        </ScrollReveal>

        {/* AI Insight Card */}
        <motion.div
          className="relative max-w-2xl w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Glowing border */}
          <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-onfly-400/30 via-onfly-500/20 to-onfly-400/30 animate-border-glow" />

          <div className="relative p-8 sm:p-10 md:p-12 rounded-3xl bg-[#0a1628]/95 backdrop-blur-xl border border-onfly-400/10">
            {/* AI icon */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-onfly-400/10 border border-onfly-400/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-onfly-400" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-onfly-400/70">Insight da IA</span>
            </div>

            {/* Typed insight content */}
            <Typewriter
              text={aiInsight.text}
              className="text-lg sm:text-xl md:text-2xl text-white/90 font-light leading-relaxed"
              speed={25}
              delay={800}
            />
          </div>
        </motion.div>

        {/* Below text */}
        <ScrollReveal delay={0.5} className="mt-12 max-w-xl text-center">
          <p className="text-base sm:text-lg text-onfly-200/50 font-light leading-relaxed">
            {aiInsight.caption}
          </p>
        </ScrollReveal>
      </div>
    </GradientBg>
  )
}
