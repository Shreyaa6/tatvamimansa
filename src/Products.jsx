import './Products.css'

function Products() {
  const products = [
    {
      id: 1,
      name: "Red Raspberry Organic White Tea",
      price: "$15.00-$150.00",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=500&fit=crop",
      rating: 5,
      discount: null
    },
    {
      id: 2,
      name: "Red Rooibos Organic, Fair Trade",
      price: "$997.61",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=500&fit=crop",
      rating: 5,
      discount: null
    },
    {
      id: 3,
      name: "Chamomile Botanical Blend Sachets",
      price: "$4.00-$28.00",
      image: "https://images.unsplash.com/photo-1597481499751-1b5c0b8b0b8b?w=400&h=500&fit=crop",
      rating: 5,
      discount: "30% OFF"
    },
    {
      id: 4,
      name: "Organic Dandelion & Peach Naturally",
      price: "$3.00-$21.00",
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=500&fit=crop",
      rating: 5,
      discount: "30% OFF"
    }
  ]

  return (
    <div className="products-section">
      <div className="products-header">
        <h2 className="products-title">Seasonal Garden Direct Teas</h2>
        <a href="#" className="view-all-link">
          View All Products
          <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a>
      </div>
      <div className="products-container">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            {product.discount && (
              <div className="discount-badge">{product.discount}</div>
            )}
            <div className="product-image-container">
              <img src={product.image} alt={product.name} className="product-image" />
            </div>
            <div className="product-rating">
              {[...Array(product.rating)].map((_, i) => (
                <svg key={i} className="star-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
              ))}
            </div>
            <h3 className="product-name">{product.name}</h3>
            <div className="product-footer">
              <span className="product-price">{product.price}</span>
              <button className="add-to-cart-btn">
                <svg className="cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4m7 14V9a2 2 0 0 0-2-2h-2M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2m-6 4h8m-8 4h8"></path>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products

