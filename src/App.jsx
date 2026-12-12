import useDebounce from './hooks/useDebounce'
import { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { useCart } from './context/CartContext'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'

function Home() {
 
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
 const debouncedSearch = useDebounce(search, 500)
  const [category, setCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=100')
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch')
        return response.json()
      })
      .then(data => {
        setProducts(data.products)
        setLoading(false)
      })
      .catch(() => {
        setError('Unable to load products.')
        setLoading(false)
      })
  }, [])

 

  const categories = [...new Set(products.map(p => p.category))]

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())

    const matchesCategory =
      category === 'all' || product.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <>
      <section className="hero">
        <h1>Find Your Perfect Product</h1>
        <p>Explore our collection of amazing products.</p>

        <div className="filters">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </section>

      <main className="products-section">
        <h2>Our Products</h2>

        {loading && <p>Loading products...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <>
            <p>Showing {filteredProducts.length} products</p>

            <div className="product-grid">
              {filteredProducts.map(product => (
                <div className="product-card" key={product.id}>
                  <img src={product.thumbnail} alt={product.title} />

                  <div className="product-info">
                    <h3>{product.title}</h3>
                    <p>{product.category}</p>
                    <p className="price">${product.price}</p>

                    <Link to={`/product/${product.id}`}>
                      <button>View Details</button>
                    </Link>

                    <button onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && <p>No products found.</p>}
          </>
        )}
      </main>
    </>
  )
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  )
}

export default App

