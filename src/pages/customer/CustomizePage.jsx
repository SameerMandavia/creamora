import { useState } from 'react'
import { useCommerce } from '../../context/useCommerce'

function CustomizePage() {
  const { products, addToCart } = useCommerce()
  const [base, setBase] = useState(products[0]?.id || '')
  const [message, setMessage] = useState('')
  const selected = products.find((product) => product.id === base) || products[0]
  const create = () => { if (!selected) return; addToCart({ ...selected, id: 'custom-' + selected.id, name: 'Your Custom ' + selected.name, description: 'A Creamora creation made your way.' }); setMessage('Your custom scoop is in the bag.') }
  return <main className="feature-page container-fluid px-4 px-lg-5"><section className="customizer-page"><span className="section-kicker">THE CREAMORA LAB</span><h1>Your scoop,<br /><em>your way.</em></h1><p>Start with a favourite base and make it yours. This demo customizer is ready for future swirl and topping options.</p><div className="customizer-controls"><label>Choose your base<select value={base} onChange={(event) => setBase(event.target.value)}>{products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select></label><button className="btn btn-brand" type="button" onClick={create}>Add custom tub <i className="bi bi-bag" /></button>{message && <small className="inline-success">{message}</small>}</div></section></main>
}

export default CustomizePage
