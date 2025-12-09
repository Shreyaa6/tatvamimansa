import './NewArrivals.css'

function NewArrivals() {
  const products = [
    {
      id: 1,
      name: "Earl Grey Premium Blend",
      price: "$24.99",
      originalPrice: "$29.99",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=500&fit=crop",
      rating: 5,
      isNew: true
    },
    {
      id: 2,
      name: "Jasmine Green Tea",
      price: "$19.99",
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=500&fit=crop",
      rating: 5,
      isNew: true
    },
    {
      id: 3,
      name: "Chamomile Herbal Tea",
      price: "$16.99",
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1597481499751-1b5c0b8b0b8b?w=400&h=500&fit=crop",
      rating: 4,
      isNew: true
    },
    {
      id: 4,
      name: "Peppermint Organic Tea",
      price: "$18.99",
      originalPrice: "$22.99",
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=500&fit=crop",
      rating: 5,
      isNew: true
    }
  ]

  return (
    <section className="new-arrivals-section">
      <div className="new-arrivals-container">
        <div className="section-header">
          <h2 className="section-title">New Arrivals</h2>
          <a href="#" className="view-all-link">
            View All
            <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              {product.isNew && (
                <div className="new-badge">New</div>
              )}
              <div className="product-image-container">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="product-image"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x500?text=Product+Image';
                  }}
                  loading="lazy"
                />
                <div className="product-actions">
                  <button className="action-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>
                  <button className="action-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                      <circle cx="9" cy="21" r="1"></circle>
                      <circle cx="20" cy="21" r="1"></circle>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="product-rating">
                {[...Array(product.rating)].map((_, i) => (
                  <svg key={i} className="star-icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                  </svg>
                ))}
              </div>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-price-container">
                <span className="product-price">{product.price}</span>
                {product.originalPrice && (
                  <span className="product-original-price">{product.originalPrice}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewArrivals

