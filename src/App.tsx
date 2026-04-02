import { useState, useEffect } from 'react'
import './App.css'
import ProductCard from './components/ProductCard'

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const handleAddToCart = (added: boolean) => {
    setCartCount(prev => added ? prev + 1 : prev - 1)
  }

  // Debouncing: tunggu 500ms setelah user berhenti mengetik
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 500)

    return () => clearTimeout(timer)
  }, [search])

  // Fetch produk ketika debouncedSearch berubah
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const url = debouncedSearch
          ? `https://dummyjson.com/products/search?q=${debouncedSearch}`
          : `https://dummyjson.com/products`
        const res = await fetch(url)
        const data = await res.json()
        setProducts(data.products)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [debouncedSearch])

  return (
    <>
      <h1>Product List</h1>
      <p>Cart: {cartCount} item</p>

      {/* Controlled Input */}
      <input
        type="text"
        placeholder="Cari produk..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Loading State */}
      {loading && <p>Loading...</p>}

      {/* Pesan jika hasil pencarian kosong */}
      {!loading && products.length === 0 && (
        <p>Produk tidak ditemukan</p>
      )}

      {/* Product List */}
      {!loading && (
        <div className="productList">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.title}
              price={product.price}
              image={product.thumbnail}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </>
  )
}

export default App