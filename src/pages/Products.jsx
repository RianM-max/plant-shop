import ProductCard from '../components/ProductCard.jsx'
import products from '../store/products.js'

export default function Products() {
  // Group by category for display
  const cats = [...new Set(products.map(p => p.category))]

  return (
    <main className="container">
      <h2>Our Plants</h2>
      {cats.map(cat => (
        <section key={cat}>
          <div className="cat-row">{cat}</div>
          <div className="grid">
            {products.filter(p => p.category === cat).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ))}
    </main>
  )
}
