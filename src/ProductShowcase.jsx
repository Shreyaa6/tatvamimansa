import './ProductShowcase.css'
import p1Image from './assets/p1.jpg'
import p2Image from './assets/p2.jpg'
import p3Image from './assets/p3.jpg'
import p4Image from './assets/p4.jpg'
import b1Image from './assets/b1.png'

function ProductShowcase() {
  const products = [
    {
      id: 1,
      name: "Chamomile Botanical Blend Sachets",
      price: "$4.00-$28.00",
      image: p1Image,
      rating: 5,
      discount: "30% OFF"
    },
    {
      id: 2,
      name: "Organic Dandelion & Peach Naturally",
      price: "$3.00-$21.00",
      image: p2Image,
      rating: 5,
      discount: "30% OFF"
    },
    {
      id: 3,
      name: "Chamomile Blend Organic Tea",
      price: "$5.00-$35.00",
      image: p3Image,
      rating: 5,
      discount: "30% OFF"
    },
    {
      id: 4,
      name: "Chamomile Botanical Blend Sachets",
      price: "$20.00-$140.00",
      image: p4Image,
      rating: 5,
      discount: "30% OFF"
    }
  ]

  return (
    <section className="product-showcase-section">
      <div className="product-showcase-container">
        <div className="showcase-header">
          <h2 className="showcase-title">Shop Our Teas</h2>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="discount-badge">{product.discount}</div>
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-actions">
                  <button className="action-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>
                  <button className="action-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"></path>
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
        <div className="banner-container">
          <img src={b1Image} alt="Tea Banner" className="banner-image" />
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase

