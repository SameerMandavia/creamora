import { useState } from 'react'
import { useCommerce } from '../../context/useCommerce'
import { useToast } from '../../context/ToastContext'
import Pagination from '../../components/common/Pagination'
import cake from '../../assets/choclate-cake.webp'
import vanillaBerry from '../../assets/cake-vanilla-berry.webp'
import pistachioRose from '../../assets/cake-pistachio-rose.webp'
import mangoCoconut from '../../assets/cake-mango-coconut.webp'
import redVelvetBerry from '../../assets/cake-red-velvet-berry.webp'
import chocolateChip from '../../assets/cake-chocolate-chip.webp'
import monsoonChai from '../../assets/cake-monsoon-chai.webp'
import winterOrange from '../../assets/cake-winter-orange.webp'
import springLavender from '../../assets/cake-spring-lavender.webp'
import festiveKesarPista from '../../assets/cake-festive-kesar-pista.webp'
import tenderCoconut from '../../assets/cake-tender-coconut.webp'
import sitaphal from '../../assets/cake-sitaphal.webp'

const cakeSizes = [{ label: 'Half kg', multiplier: 0.6, serves: '4–5' }, { label: '1 kg', multiplier: 1, serves: '8–10' }, { label: '2 kg', multiplier: 1.8, serves: '16–20' }]
const cakes = [
  { id: 'celebration-cake', name: 'Chocolate Celebration Cake', description: 'Layers of dark chocolate ice cream with a glossy ganache finish.', price: 1499, image: cake, badge: 'Bestseller' },
  { id: 'vanilla-berry-cake', name: 'Vanilla Berry Cloud', description: 'Silky vanilla layers with bright berry ripple and fresh fruit.', price: 1599, image: vanillaBerry, badge: 'New' },
  { id: 'pistachio-rose-cake', name: 'Pistachio Rose Garden', description: 'Roasted pistachio, rose cream and a delicate petal finish.', price: 1699, image: pistachioRose },
  { id: 'mango-coconut-cake', name: 'Mango Coconut Sun', description: 'Golden mango ice cream with soft coconut cream layers.', price: 1599, image: mangoCoconut, badge: 'Seasonal' },
  { id: 'red-velvet-berry-cake', name: 'Red Velvet Berry', description: 'Red velvet crumb, berry cream and a celebratory finish.', price: 1799, image: redVelvetBerry },
  { id: 'chocolate-chip-cake', name: 'Chocolate Chip Crunch', description: 'Chocolate ice cream, cookie pieces and crunchy chips.', price: 1649, image: chocolateChip, badge: 'New' },
  { id: 'monsoon-chai-cake', name: 'Monsoon Masala Chai', description: 'Chai-spiced layers with cinnamon and cardamom.', price: 1649, image: monsoonChai, badge: 'Monsoon', season: 'Monsoon' },
  { id: 'winter-orange-cake', name: 'Hot Chocolate Orange', description: 'Dark cocoa layers with a bright orange finish.', price: 1749, image: winterOrange, badge: 'Winter', season: 'Winter' },
  { id: 'spring-lavender-cake', name: 'Honey Lavender Bloom', description: 'Floral lavender cream with wildflower honey.', price: 1699, image: springLavender, badge: 'Spring', season: 'Spring' },
  { id: 'festive-kesar-pista-cake', name: 'Festive Kesar Pista', description: 'Saffron, pistachio and rose for sharing.', price: 1899, image: festiveKesarPista, badge: 'Festive', season: 'Festive' },
  { id: 'tender-coconut-cake', name: 'Tender Coconut Cloud', description: 'Cool coconut cream with delicate malai layers.', price: 1599, image: tenderCoconut, badge: 'Summer', season: 'Summer' },
  { id: 'sitaphal-cake', name: 'Sitaphal Garden', description: 'Lush custard apple cream with a soft fruit finish.', price: 1699, image: sitaphal, badge: 'Seasonal', season: 'Monsoon' },
]

function CakesPage() {
  const { addToCart } = useCommerce(); const { showToast } = useToast()
  const [message, setMessage] = useState(''); const [season, setSeason] = useState('All'); const [page, setPage] = useState(1); const [selectedSizes, setSelectedSizes] = useState({})
  const filteredCakes = season === 'All' ? cakes : cakes.filter((item) => item.season === season); const pageSize = 6; const pageCount = Math.ceil(filteredCakes.length / pageSize); const visibleCakes = filteredCakes.slice((page - 1) * pageSize, page * pageSize)
  const getSize = (id) => selectedSizes[id] || cakeSizes[1]
  const addCake = (item) => { const size = getSize(item.id); const price = Math.round(item.price * size.multiplier); addToCart({ ...item, price, category: 'Ice Cream Cakes', rating: 4.9, sizes: cakeSizes.map((option) => option.label), details: item.description }, size.label); setMessage(`${item.name} · ${size.label} added to your bag.`); showToast(`${item.name} · ${size.label} added to your bag.`) }
  return <main className="feature-page container-fluid px-4 px-lg-5"><section className="feature-hero cake-page-hero"><div><span className="section-kicker">ICE CREAM CAKES · COLLECTION</span><h1>Made for the<br /><em>big moments.</em></h1><p>Layers of creamy indulgence, custom messages and a little extra magic for the people worth celebrating.</p><a className="btn btn-brand" href="#cake-collection">Explore the cakes <i className="bi bi-arrow-down" /></a>{message && <small className="inline-success">{message}</small>}</div><div className="feature-visual cake-hero-collage"><figure className="cake-hero-card cake-hero-main"><img src={cake} alt="Chocolate celebration ice cream cake" /></figure><figure className="cake-hero-card cake-hero-side cake-hero-side-top"><img src={vanillaBerry} alt="Vanilla berry ice cream cake" /></figure><figure className="cake-hero-card cake-hero-side cake-hero-side-bottom"><img src={pistachioRose} alt="Pistachio rose ice cream cake" /></figure><span className="cake-hero-stamp">MADE<br />TO<br />CELEBRATE</span></div></section><section className="cake-collection" id="cake-collection"><div className="section-heading"><div><span className="section-kicker">THE CAKE EDIT</span><h2>Choose your <em>celebration.</em></h2></div><span className="shop-count">{filteredCakes.length} designs</span></div><div className="cake-season-filters">{['All', 'Spring', 'Summer', 'Monsoon', 'Winter', 'Festive'].map((item) => <button key={item} className={season === item ? 'active' : ''} type="button" onClick={() => { setSeason(item); setPage(1) }}>{item}</button>)}</div><div className="cake-product-grid">{visibleCakes.map((item) => { const size = getSize(item.id); return <article className="cake-product-card" key={item.id}><div className="cake-product-image">{item.badge && <span>{item.badge}</span>}<img src={item.image} alt={item.name} /></div><div className="cake-product-copy"><h3>{item.name}</h3><p>{item.description}</p><div className="cake-size-picker" aria-label={`Choose size for ${item.name}`}>{cakeSizes.map((option) => <button type="button" className={size.label === option.label ? 'active' : ''} onClick={() => setSelectedSizes({ ...selectedSizes, [item.id]: option })} key={option.label}>{option.label}</button>)}</div><div className="cake-product-footer"><strong>₹{Math.round(item.price * size.multiplier)}</strong><button className="btn btn-brand" type="button" onClick={() => addCake(item)}>Add cake <i className="bi bi-bag" /></button></div><small>{size.label} · Serves {size.serves}</small></div></article> })}</div><Pagination page={page} pageCount={pageCount} onChange={setPage} /></section><section className="cake-ingredients-note"><div><span className="section-kicker">A NOTE ON SWEETNESS</span><h2>Sweetness, <em>thoughtfully balanced.</em></h2><p>Sugar is part of the recipe: it brings sweetness, helps create a smooth ice-cream texture, and keeps each slice pleasantly soft. The amount varies by flavour and size.</p></div><div className="cake-ingredient-points"><div><i className="bi bi-droplet-half" /><span>In the ice cream</span><small>Balances flavour and texture.</small></div><div><i className="bi bi-layers" /><span>In the cake layers</span><small>Used in sponge, sauces and toppings.</small></div><div><i className="bi bi-info-circle" /><span>Need details?</span><small>Ask us for flavour-specific ingredients.</small></div></div><small className="cake-disclosure">Our current cakes are not sugar-free. Please contact us for allergen and ingredient information before ordering.</small></section><section className="cake-options"><span className="section-kicker">CHOOSE YOUR MOMENT</span><h2>Beautifully <em>customisable.</em></h2><div className="cake-option-grid"><div><i className="bi bi-rulers" /><strong>Choose a size</strong><small>Half kg · 1 kg · 2 kg</small></div><div><i className="bi bi-palette" /><strong>Pick a flavour</strong><small>Chocolate · Vanilla · Pistachio</small></div><div><i className="bi bi-chat-heart" /><strong>Add a message</strong><small>Up to 40 characters</small></div></div></section></main>
}

export default CakesPage
