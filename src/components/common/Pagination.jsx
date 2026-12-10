function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null
  return <nav className="creamora-pagination" aria-label="Pagination"><button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page"><i className="bi bi-arrow-left" /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((item) => <button type="button" className={item === page ? 'active' : ''} onClick={() => onChange(item)} aria-current={item === page ? 'page' : undefined} key={item}>{item}</button>)}<button type="button" onClick={() => onChange(page + 1)} disabled={page === pageCount} aria-label="Next page"><i className="bi bi-arrow-right" /></button></nav>
}

export default Pagination
