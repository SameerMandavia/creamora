import { Routes, Route } from 'react-router-dom'
import SiteHeader from './components/common/SiteHeader'
import SiteFooter from './components/common/SiteFooter'
import HomePage from './pages/customer/HomePage'
import './App.css'

function PlaceholderPage() {
  return <main className="placeholder-page"><p className="eyebrow">COMING NEXT</p><h1>This Creamora experience is being <em>churned.</em></h1><p>Phase 3 will bring the customer homepage and product collection to life.</p></main>
}

function App() {
  return (
    <div className="creamora-shell">
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<PlaceholderPage />} />
      </Routes>
      <SiteFooter />
    </div>
  )
}

export default App
