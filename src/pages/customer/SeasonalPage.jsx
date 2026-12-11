import { Link, useParams } from 'react-router-dom'
import ProductCard from '../../components/customer/ProductCard'
import { useCommerce } from '../../context/useCommerce'

const atmospherePieces = Array.from({ length: 12 }, (_, index) => index)

const seasonalContent = {
  summer: { label: 'SUMMER SCOOPS', title: 'Bright days,', emphasis: 'cooler rituals.', copy: 'Fresh fruit, tender coconut and floral notes made for warm afternoons.', icon: 'bi-sun' },
  monsoon: { label: 'MONSOON SCOOPS', title: 'Rainy days,', emphasis: 'warmer spoons.', copy: 'Comforting chai, jamun and bright guava flavours for slow windowside moments.', icon: 'bi-cloud-rain' },
  winter: { label: 'WINTER SCOOPS', title: 'A little more', emphasis: 'indulgence.', copy: 'Deep cocoa, roasted nuts and cosy dessert flavours for fireside evenings.', icon: 'bi-moon-stars' },
  festive: { label: 'FESTIVE SCOOPS', title: 'Gather around', emphasis: 'something sweet.', copy: 'Saffron, pistachio, praline and celebratory flavours made for sharing.', icon: 'bi-stars' },
}

function SeasonalPage() {
  const { season = 'summer' } = useParams()
  const { products } = useCommerce()
  const key = season.toLowerCase()
  const content = seasonalContent[key] || seasonalContent.summer
  const seasonalProducts = products.filter((product) => product.season?.toLowerCase() === key)

  return <main className={`seasonal-page container-fluid px-4 px-lg-5 seasonal-page-${key}`}><section className="seasonal-hero"><div className={`seasonal-atmosphere seasonal-atmosphere-${key}`} aria-hidden="true">{atmospherePieces.map((piece) => <i key={piece} style={{ '--piece': piece }} />)}</div><div><span className="section-kicker"><i className={`bi ${content.icon}`} /> {content.label}</span><h1>{content.title}<br /><em>{content.emphasis}</em></h1><p>{content.copy}</p><Link className="btn btn-brand" to="/shop">Browse every flavour <i className="bi bi-arrow-up-right" /></Link></div><div className="seasonal-hero-orbit" aria-hidden="true"><span /><span /><span /><i className={`bi ${content.icon}`} /></div></section><section className="seasonal-products"><div className="section-heading"><div><span className="section-kicker">CURATED FOR RIGHT NOW</span><h2>The season’s <em>favourites.</em></h2></div><span className="shop-count">{seasonalProducts.length} flavours</span></div>{seasonalProducts.length ? <div className="product-grid">{seasonalProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><i className="bi bi-stars" /><h2>A new season is being churned.</h2><p>Check back soon for the next Creamora edit.</p></div>}</section><nav className="seasonal-switcher" aria-label="Seasonal collections">{Object.keys(seasonalContent).map((item) => <Link className={item === key ? 'active' : ''} to={`/seasonal/${item}`} key={item}>{item}</Link>)}</nav></main>
}

export default SeasonalPage
