import './Categories.css'

function Categories() {
  const categories = [
    {
      id: 1,
      name: "Organic Teas",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop"
    },
    {
      id: 2,
      name: "Iced Teas",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=400&fit=crop"
    },
    {
      id: 3,
      name: "Tea Bags",
      image: "https://images.unsplash.com/photo-1597481499751-1b5c0b8b0b8b?w=400&h=400&fit=crop"
    },
    {
      id: 4,
      name: "Classic Teas",
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop"
    }
  ]

  return (
    <section className="categories-section">
      <div className="categories-container">
        <div className="categories-header">
          <h2 className="categories-title">Browse by Category</h2>
          <a href="#" className="view-all-link">
            View All Products
            <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category.id} className="category-card">
              <div className="category-image-container">
                <img src={category.image} alt={category.name} className="category-image" />
                <div className="category-overlay">
                  <span className="category-name">{category.name}</span>
                  <svg className="category-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories

