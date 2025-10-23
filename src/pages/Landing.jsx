import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <main className="landing">
      <div className="hero">
        <h1>Bring the Outdoors In</h1>
        <p>
          Verdant Vibes is a boutique houseplant shop dedicated to making
          homes more vibrant and healthy. We curate resilient, beautiful plants
          and deliver care tips so every plant parent can thrive.
        </p>
        <Link to="/products"><button className="cta">Get Started</button></Link>
        <div className="small" style={{marginTop:12}}>Scroll-free, straight to the plants.</div>
      </div>
    </main>
  )
}
