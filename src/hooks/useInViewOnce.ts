import { useCallback, useRef, useState } from 'react'

export function useInViewOnce(threshold = 0.2): [React.RefCallback<HTMLElement>, boolean] {
  const [hasBeenInView, setHasBeenInView] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)

  const ref = useCallback(
    (node: HTMLElement | null) => {
      if (observerRef.current) {
        observerRef.current.disconnect()
        observerRef.current = null
      }

      if (!node || hasBeenInView) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setHasBeenInView(true)
            observer.disconnect()
          }
        },
        { threshold }
      )

      observer.observe(node)
      observerRef.current = observer
    },
    [threshold, hasBeenInView]
  )

  return [ref, hasBeenInView]
}
