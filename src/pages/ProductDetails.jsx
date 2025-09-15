import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`)
        const data = await res.json()
        setProduct(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (loading) return <p>Loading product...</p>
  if (!product) return <p>Product not found</p>

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        <p><strong>Price:</strong> ${product.price}</p>
        <p>{product.description}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <Link to="/" className="btn">Back to Home</Link>
      </div>
    </div>
  )
}
