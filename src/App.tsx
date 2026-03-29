import { useState } from 'react'
import './App.css'
import ProductCard from './components/ProductCard'

const products = [
    { name: "Tas Merch Dumbways", price: 100, image: "" },
    { name: "Topi Dumbways", price: 75, image: "" },
    { name: "Baju Dumbways", price: 150, image: "" },
    { name: "Hoodie Dumbways", price: 250, image: "" },
]

function App() {
  const [cartCount, setCartCount] = useState(0)

  const handleAddToCart = (added: boolean) => {
    setCartCount(prev => added ? prev + 1 : prev - 1)
  }

  return (
    <>
      <h1>Product List</h1>
      <p>Cart: {cartCount} item</p>
      <div className="productList">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            name={product.name}
            price={product.price}
            image={product.image}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </>
  )
}

export default App