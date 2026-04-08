import { motion } from 'framer-motion'

interface RouteLinesProps {
  className?: string
  variant?: 'sparse' | 'dense' | 'converge'
}

export default function RouteLines({ className = '', variant = 'sparse' }: RouteLinesProps) {
  const paths = {
    sparse: [
      'M-50,200 Q200,100 500,180 T1000,150',
      'M-50,400 Q300,350 600,420 T1100,380',
      'M-50,600 Q250,550 550,620 T1050,580',
    ],
    dense: [
      'M-50,100 Q200,50 400,120 T800,80',
      'M-50,250 Q300,200 500,280 T900,220',
      'M-50,400 Q250,350 450,420 T850,380',
      'M-50,550 Q300,500 500,580 T900,520',
      'M-50,700 Q200,650 400,720 T800,680',
    ],
    converge: [
      'M-50,100 Q300,200 700,400',
      'M-50,300 Q300,350 700,400',
      'M1500,100 Q1100,200 700,400',
      'M1500,300 Q1100,350 700,400',
      'M-50,700 Q300,550 700,400',
      'M1500,700 Q1100,550 700,400',
    ],
  }

  const dots = {
    sparse: [
      { cx: 100, cy: 180 },
      { cx: 500, cy: 170 },
      { cx: 300, cy: 380 },
      { cx: 800, cy: 400 },
      { cx: 600, cy: 600 },
    ],
    dense: [
      { cx: 150, cy: 90 },
      { cx: 400, cy: 130 },
      { cx: 250, cy: 230 },
      { cx: 600, cy: 270 },
      { cx: 350, cy: 400 },
      { cx: 700, cy: 380 },
      { cx: 500, cy: 560 },
      { cx: 200, cy: 700 },
    ],
    converge: [
      { cx: 100, cy: 120 },
      { cx: 200, cy: 300 },
      { cx: 700, cy: 400 },
      { cx: 1200, cy: 120 },
      { cx: 1100, cy: 300 },
      { cx: 300, cy: 650 },
      { cx: 1100, cy: 650 },
    ],
  }

  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      viewBox="0 0 1400 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {paths[variant].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="rgba(12, 147, 245, 0.12)"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, delay: i * 0.5, ease: 'easeInOut' }}
        />
      ))}
      {dots[variant].map((dot, i) => (
        <motion.circle
          key={`dot-${i}`}
          cx={dot.cx}
          cy={dot.cy}
          r={3}
          fill="rgba(12, 147, 245, 0.5)"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.3, 1] }}
          transition={{
            opacity: { duration: 3, repeat: Infinity, delay: i * 0.4 },
            scale: { duration: 3, repeat: Infinity, delay: i * 0.4 },
          }}
        />
      ))}
    </svg>
  )
}
