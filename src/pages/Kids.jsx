import React from 'react'
import "../styles/kids.css"
import kidsTshirt from "../assets/kids-tshirt.jpg"
import kidsJeans from "../assets/kids-jeans.jpg"

const Kids = () => {
  const products = [
    { id: 1, name: "Kids T-Shirt", price: "$15", image: kidsTshirt, category: "Clothing" },
    { id: 2, name: "Kids Jeans", price: "$30", image: kidsJeans, category: "Clothing" },
  ]

  const handleAddToCart = (product) => {
    alert(`${product.name} added to cart!`)
  }

  const handleAddToWishlist = (product) => {
    alert(`${product.name} added to wishlist!`)
  }

  return (
    <div className="kids-container">
      <h1>Kids Collection</h1>
      
      <div className="kids-filters">
        <h3>Filters</h3>
        <div className="filter-group">
          <h4>Category</h4>
          <label><input type="checkbox" /> Clothing</label>
          <label><input type="checkbox" /> Footwear</label>
          <label><input type="checkbox" /> Accessories</label>
        </div>
        <div className="filter-group">
          <h4>Price Range</h4>
          <label><input type="checkbox" /> $0 - $15</label>
          <label><input type="checkbox" /> $15 - $30</label>
          <label><input type="checkbox" /> $30 - $50</label>
          <label><input type="checkbox" /> $50+</label>
        </div>
      </div>

      <div className="kids-products">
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

export default Kids