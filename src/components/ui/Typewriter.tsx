import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInViewOnce } from '../../hooks/useInViewOnce'

interface TypewriterProps {
  text: string
  className?: string
  speed?: number
  delay?: number
  onComplete?: () => void
  startWhenInView?: boolean
  trigger?: boolean
}

export default function Typewriter({
  text,
  className = '',
  speed = 40,
  delay = 0,
  onComplete,
  startWhenInView = true,
  trigger,
}: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [started, setStarted] = useState(false)
  const [ref, isInView] = useInViewOnce(0.3)

  const shouldStart = trigger !== undefined ? trigger : (startWhenInView ? isInView : true)

  useEffect(() => {
    if (!shouldStart || started) return

    const timeout = setTimeout(() => {
      setStarted(true)
    }, delay)

    return () => clearTimeout(timeout)
  }, [shouldStart, delay, started])

  useEffect(() => {
    if (!started) return

    let index = 0
    setDisplayedText('')

    const interval = setInterval(() => {
      if (index < text.length) {
        const char = text[index]
        setDisplayedText(text.slice(0, index + 1))
        index++

        // Pause at punctuation
        if (char === '.' || char === ',' || char === '!' || char === '?') {
          clearInterval(interval)
          setTimeout(() => {
            const resumeInterval = setInterval(() => {
              if (index < text.length) {
                setDisplayedText(text.slice(0, index + 1))
                index++
              } else {
                clearInterval(resumeInterval)
                onComplete?.()
              }
            }, speed)
          }, 200)
        }
      } else {
        clearInterval(interval)
        onComplete?.()
      }
    }, speed)

    return () => clearInterval(interval)
  }, [started, text, speed, onComplete])

  return (
    <motion.div ref={ref} className={className}>
      <span>{displayedText}</span>
      {started && displayedText.length < text.length && (
        <motion.span
          className="inline-block w-[3px] h-[1em] bg-onfly-400 ml-1 align-middle"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        />
      )}
    </motion.div>
  )
}
