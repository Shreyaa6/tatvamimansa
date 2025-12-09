import './About.css'

function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-content">
          <h2 className="about-title">About Us</h2>
          <h3 className="about-subtitle">A Family-Run Tea Store</h3>
          <p className="about-text">
            We are a family-run tea store dedicated to bringing you the finest quality teas from around the world. 
            Our passion for tea drives us to source only the best organic, fair-trade teas that are carefully 
            selected and blended to perfection.
          </p>
          <p className="about-text">
            With years of experience in the tea industry, we understand the importance of quality, freshness, 
            and sustainability. Every cup of tea we offer is a testament to our commitment to excellence and 
            our love for this ancient beverage.
          </p>
          <button className="about-button">Learn More</button>
        </div>
        <div className="about-image">
          <img 
            src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop" 
            alt="About Us" 
            className="about-img"
          />
        </div>
      </div>
    </section>
  )
}

export default About

