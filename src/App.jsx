import { Routes, Route, Link } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Products from './pages/Products.jsx'
import Cart from './pages/Cart.jsx'
import Header from './components/Header.jsx'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      <footer>© {new Date().getFullYear()} Verdant Vibes</footer>
    </>
  )
}
