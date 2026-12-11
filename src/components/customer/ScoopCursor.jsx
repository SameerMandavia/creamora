import { useEffect, useRef } from 'react'

function ScoopCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (min-width: 901px)')
    if (!media.matches) return undefined
    const handleMove = (event) => {
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${event.clientX + 14}px, ${event.clientY + 14}px, 0)`
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  return <span ref={cursorRef} className="scoop-cursor" aria-hidden="true"><i className="bi bi-stars" /></span>
}

export default ScoopCursor
