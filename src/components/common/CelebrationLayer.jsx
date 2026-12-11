import { useEffect, useState } from 'react'

const pieces = Array.from({ length: 14 }, (_, index) => index)
const seasonalPieces = Array.from({ length: 12 }, (_, index) => index)
const scoopPieces = Array.from({ length: 8 }, (_, index) => index)

function CelebrationLayer() {
  const [celebration, setCelebration] = useState(null)

  useEffect(() => {
    const handleCelebration = (event) => {
      const detail = event.detail || {}
      setCelebration({
        kind: detail.kind || 'scoop',
        message: detail.message || 'A little more sweetness.',
        season: detail.season || document.documentElement.dataset.theme || 'day',
      })
      window.clearTimeout(handleCelebration.timer)
      handleCelebration.timer = window.setTimeout(() => setCelebration(null), detail.duration || 1700)
    }

    window.addEventListener('creamora:celebrate', handleCelebration)
    return () => {
      window.removeEventListener('creamora:celebrate', handleCelebration)
      window.clearTimeout(handleCelebration.timer)
    }
  }, [])

  if (!celebration) return null

  return <div className={`celebration-layer celebration-layer-${celebration.kind}`} role="status" aria-live="polite">
    <div className={`seasonal-particles seasonal-particles-${celebration.season}`} aria-hidden="true">
      {seasonalPieces.map((piece) => <i key={piece} style={{ '--piece': piece }} />)}
    </div>
    <div className="celebration-sparkles" aria-hidden="true">{pieces.map((piece) => <i key={piece} style={{ '--piece': piece }} />)}</div>
    {celebration.kind === 'scoop' && <div className="celebration-scoop-trail" aria-hidden="true">{scoopPieces.map((piece) => <i key={piece} style={{ '--piece': piece }} />)}</div>}
    {celebration.kind === 'cake' && <div className="cake-celebration-visual" aria-hidden="true"><div className="cake-candle-row"><i /><i /><i /></div><div className="cake-celebration-cake"><span /><span /><span /></div></div>}
    {celebration.kind === 'order' && <div className="order-scoop-orbit" aria-hidden="true"><span /><i className="bi bi-stars" /></div>}
    <div className="celebration-note"><i className={`bi ${celebration.kind === 'wishlist' ? 'bi-heart-fill' : celebration.kind === 'cake' ? 'bi-cake2-fill' : 'bi-stars'}`} /><span>{celebration.message}</span></div>
  </div>
}

export default CelebrationLayer
