import { Link } from 'react-router-dom'

function BrandButton({ children, to, className = '', ...props }) {
  const classes = `btn btn-brand ${className}`.trim()
  if (to) return <Link className={classes} to={to} {...props}>{children}</Link>
  return <button className={classes} type="button" {...props}>{children}</button>
}

export default BrandButton
