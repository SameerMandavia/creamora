import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'

function ProfilePage() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <main className="account-page container-fluid px-4 px-lg-5"><div className="page-title"><div><span className="section-kicker">YOUR DETAILS</span><h1>My <em>profile.</em></h1></div></div><div className="profile-card"><div className="profile-avatar">{user.name?.slice(0, 1).toUpperCase()}</div><div><h2>{user.name}</h2><p>{user.email}</p></div></div><section className="address-card" id="address"><span className="section-kicker">DEFAULT ADDRESS</span><h2>Where should we send the sweetness?</h2><p>No saved address yet. Your next checkout will make this easy to add.</p><button type="button" className="text-link">Add an address <i className="bi bi-arrow-right" /></button></section></main>
}

export default ProfilePage
