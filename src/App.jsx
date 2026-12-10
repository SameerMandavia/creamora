import { Link } from 'react-router-dom'
import logo from './assets/Creamora Artisan Ice Cream Logo.png'
import './App.css'

function App() {
  return (
    <div className="creamora-shell">
      <div className="announcement-bar"><span>✦</span> A little luxury, delivered to your door. <span>✦</span></div>
      <header className="site-header container-fluid px-4 px-lg-5">
        <Link className="brand-lockup" to="/" aria-label="Creamora home"><img src={logo} alt="Creamora Artisan Ice Cream Co." /></Link>
        <nav className="main-nav d-none d-lg-flex" aria-label="Primary navigation">
          <Link to="/">Home</Link><Link to="/shop">Shop</Link><Link to="/collections">Collections</Link><Link to="/cakes">Ice Cream Cakes</Link><Link to="/about">Our Story</Link><Link to="/contact">Contact</Link>
        </nav>
        <div className="header-actions" aria-label="Quick actions">
          <button type="button" aria-label="Search" className="icon-button"><i className="bi bi-search" /></button>
          <button type="button" aria-label="Wishlist" className="icon-button"><i className="bi bi-heart" /></button>
          <button type="button" aria-label="Account" className="icon-button"><i className="bi bi-person" /></button>
          <Link to="/cart" className="cart-button" aria-label="Cart, 0 items"><i className="bi bi-bag" /><span>0</span></Link>
        </div>
      </header>

      <main>
        <section className="phase-hero container-fluid px-4 px-lg-5">
          <div className="hero-copy">
            <p className="eyebrow">ARTISAN ICE CREAM CO.</p>
            <h1>Indulge in the <em>art</em> of ice cream.</h1>
            <p className="hero-description">A refined collection of handcrafted flavours, churned slowly and made to turn everyday moments into something deliciously memorable.</p>
            <div className="hero-actions"><Link className="btn btn-brand" to="/shop">Explore the collection <i className="bi bi-arrow-up-right" /></Link><Link className="text-link" to="/about">Discover our story <i className="bi bi-arrow-right" /></Link></div>
            <div className="hero-note"><span className="note-line" /> Small-batch. Thoughtfully made.</div>
          </div>
          <div className="hero-art" aria-label="Decorative ice cream illustration" role="img"><div className="sun-disc" /><div className="scoop scoop-pistachio" /><div className="scoop scoop-strawberry" /><div className="scoop scoop-vanilla" /><div className="waffle-cone" /><div className="sprinkle sprinkle-one" /><div className="sprinkle sprinkle-two" /><div className="sprinkle sprinkle-three" /></div>
        </section>
        <section className="intro-strip container-fluid px-4 px-lg-5"><div><span className="section-kicker">01 / THE CREAMORA EDIT</span><h2>A little more <em>joy</em>, one scoop at a time.</h2></div><p>Welcome to a sweeter kind of ritual. Our flavours are made with honest ingredients, curious pairings and a generous helping of imagination.</p></section>
        <section className="foundation-grid container-fluid px-4 px-lg-5">
          <article className="foundation-card foundation-card-pink"><span className="card-number">02</span><i className="bi bi-stars" /><h3>Thoughtfully<br />crafted</h3><p>Premium ingredients, patiently churned.</p></article>
          <article className="foundation-card foundation-card-green"><span className="card-number">03</span><i className="bi bi-flower1" /><h3>Freshly<br />indulgent</h3><p>Made in small batches for peak delight.</p></article>
          <article className="foundation-card foundation-card-gold"><span className="card-number">04</span><i className="bi bi-box-seam" /><h3>Delivered<br />with care</h3><p>Little luxuries, arriving at your door.</p></article>
        </section>
      </main>
      <footer className="site-footer container-fluid px-4 px-lg-5"><div><span className="footer-mark">CREAMORA</span><span className="footer-tagline">Every scoop, pure indulgence.</span></div><span className="footer-meta">PHASE 01 · FOUNDATION READY</span></footer>
    </div>
  )
}

export default App
