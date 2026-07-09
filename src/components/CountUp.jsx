import { useEffect, useRef, useState } from 'react'

/**
 * Animates a stat string like "5,000+", "98%", "8+", "₹12 LPA" by counting up
 * from 0 to its numeric value when it scrolls into view.
 * Preserves the original prefix/suffix text and comma formatting exactly —
 * only the number itself is animated, no data is changed.
 *
 * Usage: <CountUp value="5,000+" />
 */
export default function CountUp({ value, duration = 1500 }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(null)
  const hasRun = useRef(false)

  // Parse "₹12 LPA" -> prefix "₹", number 12, suffix " LPA"
  const match = String(value).match(/^([^\d]*)([\d,]+\.?\d*)([^\d]*)$/)
  const prefix = match ? match[1] : ''
  const numStr = match ? match[2] : ''
  const suffix = match ? match[3] : ''
  const hasComma = numStr.includes(',')
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0
  const target = match ? parseFloat(numStr.replace(/,/g, '')) : null

  useEffect(() => {
    if (target === null) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasRun.current) {
            hasRun.current = true
            const start = performance.now()
            const animate = (now) => {
              const progress = Math.min((now - start) / duration, 1)
              // ease-out cubic
              const eased = 1 - Math.pow(1 - progress, 3)
              const current = target * eased
              setDisplay(current)
              if (progress < 1) requestAnimationFrame(animate)
              else setDisplay(target)
            }
            requestAnimationFrame(animate)
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  if (target === null) {
    // Not a parseable number (e.g. "—") — just render as-is
    return <span>{value}</span>
  }

  const shown = display === null ? 0 : display
  const formatted = decimals > 0
    ? shown.toFixed(decimals)
    : hasComma
      ? Math.round(shown).toLocaleString('en-IN')
      : String(Math.round(shown))

  return <span ref={ref}>{prefix}{formatted}{suffix}</span>
}
