import './VideoBanner.css'
import videoSrc from './assets/v1.mp4'

function VideoBanner() {
  return (
    <section className="video-banner-section">
      <div className="video-banner-container">
        <video 
          className="video-banner"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-overlay"></div>
        <div className="video-content">
          <p className="video-subtitle">EXPLORE OUR GUIDE</p>
          <h2 className="video-title">Find the right tea<br />for you</h2>
          <button className="video-button">
            See Product Range
            <svg className="button-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default VideoBanner

