
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  if (loading) return <p>Loading product...</p>
  if (!product) return <p>Product not found.</p>

  return (
    <div className="product-details">
      <Link to="/">← Back to Products</Link>

      <img src={product.thumbnail} alt={product.title} />

      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <h2>${product.price}</h2>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  )
}

export default ProductDetails
