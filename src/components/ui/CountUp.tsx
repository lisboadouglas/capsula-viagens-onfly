import { useEffect, useRef, useState } from 'react'
import { animate } from 'framer-motion'
import { useInViewOnce } from '../../hooks/useInViewOnce'

interface CountUpProps {
  to: number
  duration?: number
  delay?: number
  prefix?: string
  suffix?: string
  decimals?: number
  separator?: string
  className?: string
}

function formatNumber(value: number, decimals: number, separator: string): string {
  if (decimals > 0) {
    const fixed = value.toFixed(decimals)
    const [intPart, decPart] = fixed.split('.')
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    return `${formattedInt},${decPart}`
  }
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, separator)
}

export default function CountUp({
  to,
  duration = 2,
  delay = 0,
  prefix = '',
  suffix = '',
  decimals = 0,
  separator = '.',
  className = '',
}: CountUpProps) {
  const [displayValue, setDisplayValue] = useState('0')
  const [ref, isInView] = useInViewOnce(0.3)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isInView || hasAnimated.current) return
    hasAnimated.current = true

    const timeout = setTimeout(() => {
      const controls = animate(0, to, {
        duration,
        ease: 'easeOut',
        onUpdate(value) {
          setDisplayValue(formatNumber(value, decimals, separator))
        },
      })

      return () => controls.stop()
    }, delay)

    return () => clearTimeout(timeout)
  }, [isInView, to, duration, delay, decimals, separator])

  return (
    <span ref={ref} className={className}>
      {prefix}{displayValue}{suffix}
    </span>
  )
}
