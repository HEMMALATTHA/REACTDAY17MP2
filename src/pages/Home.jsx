import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <section>
      <h2>Product List</h2>
      <div className="grid">
        {products.map(product => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h4>{product.title}</h4>
            <p>${product.price}</p>
            <Link to={`/product/${product.id}`} className="btn">View Details</Link>
          </div>
        ))}
      </div>
    </section>
  )
}
