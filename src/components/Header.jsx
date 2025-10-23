import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Header() {
  const location = useLocation()
  const totalCount = useSelector(state => Object.values(state.cart.items).reduce((sum, it) => sum + it.qty, 0))

  return (
    <header>
      <div className="header-inner">
        <Link to="/" className="brand">Our Plants</Link>
        <nav>
          {location.pathname !== '/products' && <Link to="/products">Products</Link>}
          {location.pathname !== '/cart' && <Link to="/cart" className="cart-link">Cart <span className="icon">🛒</span>{totalCount > 0 && <span className="cart-count">{totalCount}</span>}</Link>}
        </nav>
      </div>
    </header>
  )
}
