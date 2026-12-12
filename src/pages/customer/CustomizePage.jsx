import { useMemo, useState } from 'react'
import { useCommerce } from '../../context/useCommerce'
import { useToast } from '../../context/ToastContext'

const addOns = [
  ['caramel', 'Caramel ribbon', 'bi-droplet-half', 40],
  ['crunch', 'Pistachio crunch', 'bi-flower1', 55],
  ['petals', 'Rose petals', 'bi-stars', 30],
]

function CustomizePage() {
  const { products, addToCart } = useCommerce()
  const { showToast } = useToast()
  const [base, setBase] = useState(products[0]?.id || '')
  const [selectedAddOns, setSelectedAddOns] = useState([])
  const [previewKey, setPreviewKey] = useState(0)
  const [priceKey, setPriceKey] = useState(0)
  const selected = products.find((product) => product.id === base) || products[0]
  const addOnTotal = selectedAddOns.reduce((total, id) => total + (addOns.find((item) => item[0] === id)?.[3] || 0), 0)
  const total = (selected?.price || 0) + addOnTotal
  const selectedLabels = useMemo(() => selectedAddOns.map((id) => addOns.find((item) => item[0] === id)?.[1]).filter(Boolean), [selectedAddOns])

  const chooseBase = (id) => {
    setBase(id)
    setPreviewKey((current) => current + 1)
  }
  const toggleAddOn = (id) => {
    setSelectedAddOns((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
    setPriceKey((current) => current + 1)
  }
  const create = () => {
    if (!selected) return
    addToCart({ ...selected, id: `custom-${selected.id}-${selectedAddOns.join('-') || 'classic'}`, name: `Your Custom ${selected.name}`, description: selectedLabels.length ? `${selected.description} Finished with ${selectedLabels.join(', ').toLowerCase()}.` : 'A Creamora creation made your way.', price: total })
    showToast('Your custom tub was added to the bag.')
  }

  return <main className="feature-page container-fluid px-4 px-lg-5"><section className="customizer-page box-builder"><div className="box-builder-copy"><span className="section-kicker">THE CREAMORA LAB</span><h1>Your scoop,<br /><em>your way.</em></h1><p>Start with a favourite base, add a little texture, and make a tub that feels entirely yours.</p><div className="box-builder-price"><span>Your tub from</span><strong key={priceKey} className="box-builder-price-value">₹{total}</strong></div><button className="btn btn-brand" type="button" onClick={create}>Add custom tub <i className="bi bi-bag-plus" /></button></div><div className="box-builder-visual"><div className="custom-tub-orbit"><span /><span /><span /><div className="custom-toppings" aria-label="Selected toppings">{selectedAddOns.map((id, index) => { const topping = addOns.find((item) => item[0] === id); return <span className={`custom-topping custom-topping-${id}`} style={{ '--topping-index': index }} title={topping?.[1]} key={id}><i className={`bi ${topping?.[2]}`} /></span> })}</div><img key={`${selected?.id}-${previewKey}`} className="builder-scoop-image" src={selected?.image} alt={selected?.name || 'Custom ice cream'} /></div><div className="custom-tub-label"><span>YOUR CREATION</span><strong>{selected?.name || 'Choose a base'}</strong>{selectedLabels.length > 0 && <small>{selectedLabels.join(' · ')}</small>}</div></div><div className="box-builder-controls"><label className="builder-label">01 · Choose your base</label><div className="builder-flavours">{products.slice(0, 8).map((product) => <button type="button" className={base === product.id ? 'active' : ''} onClick={() => chooseBase(product.id)} key={product.id}><img src={product.image} alt="" /><span>{product.name}</span></button>)}</div><label className="builder-label">02 · Add a flourish</label><div className="builder-addons">{addOns.map(([id, label, icon, price]) => <button type="button" className={selectedAddOns.includes(id) ? 'active' : ''} onClick={() => toggleAddOn(id)} key={id}><i className={`bi ${icon}`} /><span>{label}</span><small>+ ₹{price}</small></button>)}</div></div></section></main>
}

export default CustomizePage
