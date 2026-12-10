import { Link } from 'react-router-dom'
import BrandButton from '../../components/common/BrandButton'
import FeatureCard from '../../components/customer/FeatureCard'
import ProductCard from '../../components/customer/ProductCard'
import vanilla from '../../assets/vanilla.png'
import chocolate from '../../assets/choclate.png'
import pistachio from '../../assets/pista-icecream.png'
import strawberry from '../../assets/strawberry.png'
import cake from '../../assets/choclate-cake.png'
import assortment from '../../assets/4-icecream.png'

const signatureProducts = [
  { name: 'Vanilla Élite', slug: 'vanilla-elite', description: 'Madagascan vanilla, softly spun.', price: '349', rating: '4.9', badge: 'Bestseller', image: vanilla },
  { name: 'Belgian Noir', slug: 'belgian-noir', description: 'Dark chocolate, deeply indulgent.', price: '399', rating: '4.8', badge: 'New', image: chocolate },
  { name: 'Pistachio Royale', slug: 'pistachio-royale', description: 'Roasted pistachio, a little regal.', price: '429', rating: '4.9', image: pistachio },
  { name: 'Strawberry Blush', slug: 'strawberry-blush', description: 'Real berries, delicate and bright.', price: '379', rating: '4.7', image: strawberry },
]

const categories = [
  { label: 'The classics', detail: 'Comfort, perfected.', tone: 'lavender', icon: 'bi-stars' },
  { label: 'Fruit forward', detail: 'Bright, fresh, joyful.', tone: 'pink', icon: 'bi-flower1' },
  { label: 'The indulgent edit', detail: 'For chocolate lovers.', tone: 'gold', icon: 'bi-heart-fill' },
]

function HomePage() {
  return (
    <main>
      <section className="phase-hero container-fluid px-4 px-lg-5">
        <div className="hero-copy"><p className="eyebrow">ARTISAN ICE CREAM CO.</p><h1>Indulge in the <em>art</em> of ice cream.</h1><p className="hero-description">A refined collection of handcrafted flavours, churned slowly and made to turn everyday moments into something deliciously memorable.</p><div className="hero-actions"><BrandButton to="/shop">Explore the collection <i className="bi bi-arrow-up-right" /></BrandButton><Link className="text-link" to="/about">Discover our story <i className="bi bi-arrow-right" /></Link></div><div className="hero-note"><span className="note-line" /> Small-batch. Thoughtfully made.</div></div>
        <div className="hero-art" aria-label="Decorative ice cream illustration" role="img"><div className="sun-disc" /><div className="scoop scoop-pistachio" /><div className="scoop scoop-strawberry" /><div className="scoop scoop-vanilla" /><div className="waffle-cone" /><div className="sprinkle sprinkle-one" /><div className="sprinkle sprinkle-two" /><div className="sprinkle sprinkle-three" /></div>
      </section>

      <section className="signature-section container-fluid px-4 px-lg-5"><div className="section-heading"><div><span className="section-kicker">01 / SIGNATURE COLLECTION</span><h2>Meet your new <em>favourite</em> flavours.</h2></div><Link className="text-link" to="/shop">View all flavours <i className="bi bi-arrow-right" /></Link></div><div className="product-grid">{signatureProducts.map((product) => <ProductCard key={product.slug} product={product} />)}</div></section>

      <section className="category-section container-fluid px-4 px-lg-5"><div className="section-heading"><div><span className="section-kicker">02 / FIND YOUR FLAVOUR</span><h2>Something for every <em>mood.</em></h2></div></div><div className="category-grid">{categories.map((category) => <Link to="/shop" className={`category-card category-${category.tone}`} key={category.label}><i className={`bi ${category.icon}`} /><span>{category.label}</span><small>{category.detail}</small><b><i className="bi bi-arrow-up-right" /></b></Link>)}</div></section>

      <section className="custom-callout container-fluid px-4 px-lg-5"><div className="custom-copy"><span className="section-kicker">03 / YOUR PERFECT SCOOP</span><h2>Create your own little <em>luxury.</em></h2><p>Choose your base, add your favourite swirls and finish with a flourish. Your dream tub, made exactly your way.</p><BrandButton to="/customize">Start creating <i className="bi bi-arrow-up-right" /></BrandButton></div><div className="custom-image"><img src={assortment} alt="Assorted Creamora ice cream flavours" /></div></section>

      <section className="cake-feature container-fluid px-4 px-lg-5"><div className="cake-image"><img src={cake} alt="Creamora chocolate ice cream cake" /></div><div className="cake-copy"><span className="section-kicker">04 / CELEBRATE SWEETLY</span><h2>Make it a <em>cake</em> occasion.</h2><p>Layers of creamy indulgence, made for the moments worth gathering around.</p><Link className="text-link" to="/cakes">Explore ice cream cakes <i className="bi bi-arrow-right" /></Link></div></section>

      <section className="story-band container-fluid px-4 px-lg-5"><div className="story-copy"><span className="section-kicker">05 / OUR STORY</span><h2>Made slowly.<br /><em>Loved deeply.</em></h2><p>Creamora began with a simple belief: the best things in life deserve a little more time. We make our ice cream in small batches, with beautiful ingredients and an obsession with the details.</p><Link className="text-link" to="/about">Read our story <i className="bi bi-arrow-right" /></Link></div><div className="story-seal"><img src={assortment} alt="" /><div className="seal-copy">CHURNED<br />WITH<br />CARE</div></div></section>

      <section className="foundation-section container-fluid px-4 px-lg-5"><div className="section-heading"><div><span className="section-kicker">06 / THE CREAMORA PROMISE</span><h2>Good ingredients.<br /><em>Good energy.</em></h2></div></div><div className="foundation-grid"><FeatureCard number="01" icon="stars" tone="pink" title={<>Thoughtfully<br />crafted</>} description="Premium ingredients, patiently churned." /><FeatureCard number="02" icon="flower1" tone="green" title={<>Freshly<br />indulgent</>} description="Made in small batches for peak delight." /><FeatureCard number="03" icon="box-seam" tone="gold" title={<>Delivered<br />with care</>} description="Little luxuries, arriving at your door." /></div></section>

      <section className="testimonial-section container-fluid px-4 px-lg-5"><span className="section-kicker">07 / KIND WORDS</span><blockquote>“The kind of ice cream that makes you close your eyes on the first bite.”</blockquote><p>— Rhea M., Creamora regular</p></section>

      <section className="newsletter-section container-fluid px-4 px-lg-5"><div><span className="section-kicker">08 / STAY IN THE LOOP</span><h2>A scoop of sweetness,<br /><em>in your inbox.</em></h2></div><form className="newsletter-form" onSubmit={(event) => event.preventDefault()}><label htmlFor="newsletter-email">Your email address</label><div><input id="newsletter-email" type="email" placeholder="you@example.com" required /><button type="submit" aria-label="Subscribe"><i className="bi bi-arrow-up-right" /></button></div><small>New flavours, sweet notes and first dibs. No spam, ever.</small></form></section>
    </main>
  )
}

export default HomePage
