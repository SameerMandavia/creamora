import { useState } from 'react'
import { useCommerce } from '../../context/useCommerce'
import cake from '../../assets/choclate-cake.png'

function CakesPage() {
  const { addToCart } = useCommerce()
  const [message, setMessage] = useState('')
  const addCake = () => { addToCart({ id: 'celebration-cake', name: 'Chocolate Celebration Cake', category: 'Ice Cream Cakes', description: 'Layered chocolate ice cream cake.', price: 1499, rating: 4.9, image: cake, sizes: ['1 kg'] }, '1 kg'); setMessage('Cake added to your bag.') }
  return <main className="feature-page container-fluid px-4 px-lg-5"><section className="feature-hero cake-page-hero"><div><span className="section-kicker">ICE CREAM CAKES · DEMO COLLECTION</span><h1>Made for the<br /><em>big moments.</em></h1><p>Layers of creamy indulgence, custom messages and a little extra magic for the people worth celebrating.</p><button className="btn btn-brand" type="button" onClick={addCake}>Add celebration cake <i className="bi bi-bag" /></button>{message && <small className="inline-success">{message}</small>}</div><div className="feature-visual"><img src={cake} alt="Chocolate ice cream cake" /></div></section><section className="cake-options"><span className="section-kicker">CHOOSE YOUR MOMENT</span><h2>Beautifully <em>customisable.</em></h2><div className="cake-option-grid"><div><i className="bi bi-rulers" /><strong>Choose a size</strong><small>Half kg · 1 kg · 2 kg</small></div><div><i className="bi bi-palette" /><strong>Pick a flavour</strong><small>Chocolate · Vanilla · Pistachio</small></div><div><i className="bi bi-chat-heart" /><strong>Add a message</strong><small>Up to 40 characters</small></div></div></section></main>
}

export default CakesPage
