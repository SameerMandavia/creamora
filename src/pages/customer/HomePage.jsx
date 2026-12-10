import { Link } from 'react-router-dom'
import BrandButton from '../../components/common/BrandButton'
import FeatureCard from '../../components/customer/FeatureCard'

function HomePage() {
  return (
    <main>
      <section className="phase-hero container-fluid px-4 px-lg-5">
        <div className="hero-copy">
          <p className="eyebrow">ARTISAN ICE CREAM CO.</p>
          <h1>Indulge in the <em>art</em> of ice cream.</h1>
          <p className="hero-description">A refined collection of handcrafted flavours, churned slowly and made to turn everyday moments into something deliciously memorable.</p>
          <div className="hero-actions"><BrandButton to="/shop">Explore the collection <i className="bi bi-arrow-up-right" /></BrandButton><Link className="text-link" to="/about">Discover our story <i className="bi bi-arrow-right" /></Link></div>
          <div className="hero-note"><span className="note-line" /> Small-batch. Thoughtfully made.</div>
        </div>
        <div className="hero-art" aria-label="Decorative ice cream illustration" role="img"><div className="sun-disc" /><div className="scoop scoop-pistachio" /><div className="scoop scoop-strawberry" /><div className="scoop scoop-vanilla" /><div className="waffle-cone" /><div className="sprinkle sprinkle-one" /><div className="sprinkle sprinkle-two" /><div className="sprinkle sprinkle-three" /></div>
      </section>
      <section className="intro-strip container-fluid px-4 px-lg-5"><div><span className="section-kicker">01 / THE CREAMORA EDIT</span><h2>A little more <em>joy</em>, one scoop at a time.</h2></div><p>Welcome to a sweeter kind of ritual. Our flavours are made with honest ingredients, curious pairings and a generous helping of imagination.</p></section>
      <section className="foundation-grid container-fluid px-4 px-lg-5">
        <FeatureCard number="02" icon="stars" tone="pink" title={<>Thoughtfully<br />crafted</>} description="Premium ingredients, patiently churned." />
        <FeatureCard number="03" icon="flower1" tone="green" title={<>Freshly<br />indulgent</>} description="Made in small batches for peak delight." />
        <FeatureCard number="04" icon="box-seam" tone="gold" title={<>Delivered<br />with care</>} description="Little luxuries, arriving at your door." />
      </section>
    </main>
  )
}

export default HomePage
