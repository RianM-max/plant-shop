import { useDispatch, useSelector } from 'react-redux'
import { incItem, decItem, removeItem, selectTotals } from '../store/cartSlice.js'
import { Link } from 'react-router-dom'

export default function Cart() {
  const dispatch = useDispatch()
  const items = useSelector(state => state.cart.items)
  const { totalItems, totalCost } = useSelector(selectTotals)

  const list = Object.values(items)

  return (
    <main className="container">
      <h2>Your Cart</h2>
      <div className="small">{totalItems} total item(s)</div>

      <div>
        {list.length === 0 && <div className="small" style={{marginTop:12}}>Your cart is empty.</div>}
        {list.map(it => (
          <div key={it.id} className="cart-row">
            <img src={it.img} alt={it.name} />
            <div>
              <div><strong>{it.name}</strong></div>
              <div className="small">${it.price.toFixed(2)} each</div>
            </div>
            <div style={{display:'flex', alignItems:'center', gap:8}}>
              <button onClick={() => dispatch(decItem(it.id))} disabled={it.qty<=1}>−</button>
              <div style={{minWidth:24, textAlign:'center'}}>{it.qty}</div>
              <button onClick={() => dispatch(incItem(it.id))}>+</button>
            </div>
            <div style={{fontWeight:700}}>${(it.price * it.qty).toFixed(2)}</div>
            <button className="btn-secondary" onClick={() => dispatch(removeItem(it.id))}>Delete</button>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <div><strong>Total:</strong> ${totalCost.toFixed(2)}</div>
        <div style={{display:'flex', gap:8}}>
          <button onClick={() => alert('Checkout coming soon!')}>Checkout</button>
          <Link to="/products"><button className="btn-secondary">Continue Shopping</button></Link>
        </div>
      </div>
    </main>
  )
}
