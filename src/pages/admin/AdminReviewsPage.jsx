import { useState } from 'react'

function AdminReviewsPage() {
  const [reviews, setReviews] = useState([{ id: 1, name: 'Rhea M.', product: 'Vanilla Élite', rating: 5, text: 'The kind of ice cream that makes you close your eyes on the first bite.', status: 'Published' }, { id: 2, name: 'Aarav K.', product: 'Pistachio Royale', rating: 5, text: 'Elegant, nutty and not too sweet. A new favourite.', status: 'Published' }])
  const remove = (id) => setReviews(reviews.filter((review) => review.id !== id))
  return <div className="admin-overview"><div className="admin-page-heading"><div><span className="admin-eyebrow">SOCIAL PROOF</span><h1>Kind <em>words.</em></h1><p>Review moderation for the Creamora community.</p></div></div><div className="admin-panel review-list">{reviews.map((review) => <div className="review-row" key={review.id}><div className="review-stars">{'★'.repeat(review.rating)}</div><blockquote>“{review.text}”</blockquote><div><strong>{review.name}</strong><small>{review.product}</small></div><span className="table-status">{review.status}</span><button type="button" onClick={() => remove(review.id)} aria-label="Remove review"><i className="bi bi-trash3" /></button></div>)}</div></div>
}

export default AdminReviewsPage
