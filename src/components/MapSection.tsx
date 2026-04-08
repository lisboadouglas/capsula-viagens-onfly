import { motion } from 'framer-motion'
import GradientBg from './ui/GradientBg'
import ScrollReveal from './ui/ScrollReveal'
import { useInViewOnce } from '../hooks/useInViewOnce'
import { brazilMapData } from '../data/mapdata.js'
import type { BrazilMapData } from '../data/map-types'

const mapData = brazilMapData as BrazilMapData

interface MapSectionProps {
  routes: Array<{ from: string; to: string; count: number }>
}

const cities: Record<string, { x: number; y: number; label: string; code: string }> = {
  SP: { x: 555, y: 610, label: 'Sao Paulo', code: 'GRU' },
  RJ: { x: 670, y: 600, label: 'Rio de Janeiro', code: 'GIG' },
  BSB: { x: 574, y: 469, label: 'Brasilia', code: 'BSB' },
  BH: { x: 630, y: 545, label: 'Belo Horizonte', code: 'CNF' },
  CWB: { x: 500, y: 660, label: 'Curitiba', code: 'CWB' },
  POA: { x: 465, y: 760, label: 'Porto Alegre', code: 'POA' },
  SSA: { x: 740, y: 410, label: 'Salvador', code: 'SSA' },
  REC: { x: 800, y: 315, label: 'Recife', code: 'REC' },
  FOR: { x: 755, y: 230, label: 'Fortaleza', code: 'FOR' },
}

function getArcPath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const midX = (from.x + to.x) / 2
  const midY = (from.y + to.y) / 2
  const dx = to.x - from.x
  const dy = to.y - from.y
  const dist = Math.sqrt(dx * dx + dy * dy)
  const curvature = dist * 0.3
  const cx = midX - (dy / dist) * curvature
  const cy = midY + (dx / dist) * curvature
  return `M${from.x},${from.y} Q${cx},${cy} ${to.x},${to.y}`
}

function formatCount(count: number): string {
  return count.toLocaleString('pt-BR')
}

const stateCodes = Object.keys(mapData.paths)

export default function MapSection({ routes }: MapSectionProps) {
  const [ref, isInView] = useInViewOnce(0.2)

  return (
    <GradientBg variant="map">
      <div
        ref={ref}
        className="relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-screen px-6 py-20 gap-12 max-w-7xl mx-auto"
      >
        {/* Map SVG */}
        <div className="flex-1 max-w-2xl w-full">
          <svg
            viewBox="0 0 1000 912"
            className="w-full h-auto"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Route gradient */}
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0C93F5" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#009EFB" stopOpacity="0.5" />
              </linearGradient>

              {/* Glow filter for routes */}
              <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Glow filter for city dots */}
              <filter id="cityGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* State paths */}
            {stateCodes.map((code, i) => (
              <motion.path
                key={code}
                d={mapData.paths[code]}
                fill="rgba(12, 147, 245, 0.06)"
                stroke="rgba(12, 147, 245, 0.2)"
                strokeWidth="0.8"
                strokeLinejoin="round"
                className="hover:fill-[rgba(12,147,245,0.14)] transition-colors duration-300"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.3 + i * 0.04,
                  ease: 'easeOut',
                }}
              />
            ))}

            {/* Route arcs */}
            {routes.map((route, i) => {
              const from = cities[route.from]
              const to = cities[route.to]
              if (!from || !to) return null
              const path = getArcPath(from, to)
              const strokeW = Math.max(1.5, 4 - i * 0.5)
              return (
                <motion.path
                  key={`route-${route.from}-${route.to}`}
                  d={path}
                  fill="none"
                  stroke="url(#routeGradient)"
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                  filter="url(#routeGlow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 1.5, delay: 1.5 + i * 0.3, ease: 'easeInOut' }}
                />
              )
            })}

            {/* City dots */}
            {Object.entries(cities).map(([key, city], i) => (
              <g key={key}>
                {/* Pulse ring */}
                <motion.circle
                  cx={city.x}
                  cy={city.y}
                  r={8}
                  fill="none"
                  stroke="rgba(12, 147, 245, 0.4)"
                  strokeWidth="1"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={
                    isInView
                      ? { scale: [1, 2.2, 1], opacity: [0.4, 0, 0.4] }
                      : { scale: 0, opacity: 0 }
                  }
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: 2 + i * 0.2,
                    ease: 'easeOut',
                  }}
                />

                {/* Core dot */}
                <motion.circle
                  cx={city.x}
                  cy={city.y}
                  r={5}
                  fill="#0C93F5"
                  filter="url(#cityGlow)"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 + i * 0.1 }}
                />

                {/* Airport code label - desktop only */}
                <motion.text
                  x={city.x}
                  y={city.y - 14}
                  textAnchor="middle"
                  className="fill-white/60 hidden lg:inline"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Poppins, sans-serif"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 1.5 + i * 0.1 }}
                >
                  {city.code}
                </motion.text>
              </g>
            ))}
          </svg>
        </div>

        {/* Route list */}
        <div className="flex-1 max-w-md w-full space-y-8">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Os caminhos mais percorridos do Brasil corporativo
            </h2>
          </ScrollReveal>

          <div className="space-y-4">
            {routes.map((route, i) => {
              const fromCity = cities[route.from]
              const toCity = cities[route.to]
              return (
                <ScrollReveal key={`${route.from}-${route.to}`} delay={0.3 + i * 0.1}>
                  <div className="flex items-center justify-between py-3 px-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/[0.08] transition-colors duration-300">
                    <div className="flex items-center gap-3">
                      <span className="text-onfly-400 font-bold text-lg w-6">{i + 1}</span>
                      <div className="flex flex-col">
                        <span className="text-white font-semibold text-lg">
                          {fromCity?.code ?? route.from} &rarr; {toCity?.code ?? route.to}
                        </span>
                        <span className="text-white/40 text-xs">
                          {fromCity?.label ?? route.from} — {toCity?.label ?? route.to}
                        </span>
                      </div>
                    </div>
                    <span className="text-onfly-300/80 font-medium whitespace-nowrap">
                      {formatCount(route.count)} viagens
                    </span>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </div>
    </GradientBg>
  )
}
