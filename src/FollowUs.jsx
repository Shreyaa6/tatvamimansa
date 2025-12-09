import './FollowUs.css'

function FollowUs() {
  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop",
      alt: "Tea collection"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=400&fit=crop",
      alt: "Herbal tea"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1597481499751-1b5c0b8b0b8b?w=400&h=400&fit=crop",
      alt: "Tea ceremony"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
      alt: "Tea preparation"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      alt: "Tea leaves"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop",
      alt: "Tea ingredients"
    }
  ]

  return (
    <section className="follow-us-section">
      <div className="follow-us-container">
        <h2 className="follow-us-title">Follow Us</h2>
        <div className="follow-us-gallery">
          {images.map((image) => (
            <div key={image.id} className="gallery-item">
              <img src={image.src} alt={image.alt} className="gallery-image" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FollowUs

