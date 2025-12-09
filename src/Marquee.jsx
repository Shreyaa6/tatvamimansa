import './Marquee.css'

function Marquee() {
  const features = [
    "Farm-fresh Quality",
    "100% Natural",
    "No preservatives",
    "Plant-Based Teabags",
    "Zero Caffeine",
    "Non-GMO"
  ]

  // Duplicate the array 3 times for seamless infinite scroll (animation moves -33.333%)
  const duplicatedFeatures = [...features, ...features, ...features]

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {duplicatedFeatures.map((feature, index) => (
          <span key={index} className="marquee-item">
            {feature}
            <span className="marquee-bullet"> • </span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee

