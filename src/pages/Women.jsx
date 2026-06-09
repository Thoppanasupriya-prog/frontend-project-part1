import React from 'react'
import "../styles/women.css"
import womenTshirt from "../assets/women-tshirt.jpg"
import womenJeans from "../assets/women-jeans.jpg"

const Women = () => {
  const products = [
    { id: 1, name: "Casual T-Shirt", price: "$25", image: womenTshirt, category: "Clothing" },
    { id: 2, name: "Denim Jeans", price: "$60", image: womenJeans, category: "Clothing" },
  ]

  const handleAddToCart = (product) => {
    alert(`${product.name} added to cart!`)
  }

  const handleAddToWishlist = (product) => {
    alert(`${product.name} added to wishlist!`)
  }

  return (
    <div className="women-container">
      <h1>Women's Collection</h1>
      
      <div className="women-filters">
        <h3>Filters</h3>
        <div className="filter-group">
          <h4>Category</h4>
          <label><input type="checkbox" /> Clothing</label>
          <label><input type="checkbox" /> Footwear</label>
          <label><input type="checkbox" /> Accessories</label>
        </div>
        <div className="filter-group">
          <h4>Price Range</h4>
          <label><input type="checkbox" /> $0 - $25</label>
          <label><input type="checkbox" /> $25 - $50</label>
          <label><input type="checkbox" /> $50 - $100</label>
          <label><input type="checkbox" /> $100+</label>
        </div>
      </div>

      <div className="women-products">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <h3>{product.name}</h3>
            <p className="price">{product.price}</p>
            <div className="product-buttons">
              <button className="cart-btn" onClick={() => handleAddToCart(product)}>Add to Cart</button>
              <button className="wishlist-btn" onClick={() => handleAddToWishlist(product)}>❤️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Women