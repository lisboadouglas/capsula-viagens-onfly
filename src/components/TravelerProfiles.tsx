import { motion } from 'framer-motion'
import GradientBg from './ui/GradientBg'
import ScrollReveal from './ui/ScrollReveal'
import { useInViewOnce } from '../hooks/useInViewOnce'
import type { RetrospectiveData } from '../data/types'

interface TravelerProfilesProps {
  profiles: RetrospectiveData['profiles']
}

const profileStyles = [
  {
    color: 'from-onfly-400/30 to-onfly-500/10',
    borderColor: 'border-onfly-400/30',
    accentColor: 'text-onfly-400',
    dotColor: 'bg-onfly-400',
    glowColor: 'bg-onfly-400/10',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    color: 'from-purple-400/30 to-purple-600/10',
    borderColor: 'border-purple-400/30',
    accentColor: 'text-purple-400',
    dotColor: 'bg-purple-400',
    glowColor: 'bg-purple-400/10',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
]

export default function TravelerProfiles({ profiles }: TravelerProfilesProps) {
  const [ref, isInView] = useInViewOnce(0.2)

  return (
    <GradientBg variant="profiles">
      <div
        ref={ref}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20"
      >
        <ScrollReveal className="mb-14 text-center max-w-2xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Cada viajante tem um estilo
          </h2>
          <p className="mt-4 text-lg text-onfly-200/50 font-light">
            A Onfly aprendeu a reconhecer todos.
          </p>
        </ScrollReveal>

        {/* Profile cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
          {profiles.map((profile, i) => {
            const style = profileStyles[i % profileStyles.length]
            return (
              <ScrollReveal key={profile.label} delay={i * 0.2} direction={i === 0 ? 'left' : 'right'}>
                <motion.div
                  className={`relative p-8 rounded-3xl bg-gradient-to-br ${style.color} border ${style.borderColor} backdrop-blur-sm overflow-hidden`}
                  animate={
                    isInView
                      ? { y: [0, -6, 0] }
                      : {}
                  }
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: i * 1,
                    ease: 'easeInOut',
                  }}
                >
                  {/* Decorative glow */}
                  <div
                    className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] ${style.glowColor}`}
                  />

                  <div className="relative z-10">
                    <div className={`mb-4 ${style.accentColor}`}>{style.icon}</div>
                    <h3 className="text-2xl font-bold mb-6">{profile.label}</h3>
                    <ul className="space-y-3">
                      {profile.traits.map((trait, j) => (
                        <motion.li
                          key={trait}
                          className="flex items-start gap-3 text-white/70"
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                          transition={{ delay: 0.5 + i * 0.3 + j * 0.1 }}
                        >
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${style.dotColor}`} />
                          <span className="text-sm sm:text-base font-light">{trait}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </GradientBg>
  )
}
