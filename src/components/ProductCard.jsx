import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../store/cartSlice.js'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const inCart = useSelector(state => !!state.cart.items[product.id])

  const onAdd = () => {
    dispatch(addItem(product))
  }

  return (
    <div className="card">
      <img src={product.img} alt={product.name} />
      <div className="card-content">
        <div className="badge">{product.category}</div>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', gap:8}}>
          <strong>{product.name}</strong>
          <span className="price">${product.price.toFixed(2)}</span>
        </div>
        <button disabled={inCart} onClick={onAdd}>{inCart ? 'Added' : 'Add to Cart'}</button>
      </div>
    </div>
  )
}
