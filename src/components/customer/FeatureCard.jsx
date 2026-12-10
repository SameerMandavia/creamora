function FeatureCard({ number, icon, title, description, tone }) {
  return (
    <article className={`foundation-card foundation-card-${tone}`}>
      <span className="card-number">{number}</span>
      <i className={`bi bi-${icon}`} aria-hidden="true" />
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default FeatureCard
