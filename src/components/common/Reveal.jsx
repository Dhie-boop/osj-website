import { useEffect, useRef, useState } from 'react'

/**
 * Fades content in once when it scrolls into view. The content stays visible
 * if IntersectionObserver is unavailable or reduced motion is preferred (CSS).
 */
export default function Reveal({ as: Tag = 'div', children, className, ...props }) {
  const ref = useRef(null)
  const [state, setState] = useState(() =>
    typeof window !== 'undefined' && 'IntersectionObserver' in window ? 'hidden' : 'visible',
  )

  useEffect(() => {
    const node = ref.current
    if (!node || state === 'visible') return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('visible')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [state])

  return (
    <Tag ref={ref} data-reveal={state} className={className} {...props}>
      {children}
    </Tag>
  )
}
