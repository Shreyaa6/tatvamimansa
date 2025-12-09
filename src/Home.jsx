import { useState, useEffect } from 'react'
import './Home.css'
import h2Image from './assets/h2.jpg'

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const images = [h2Image]

  const handleNext = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
      setTimeout(() => {
        setIsTransitioning(false)
      }, 50)
    }, 600)
  }

  const handlePrevious = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? images.length - 1 : prevIndex - 1
      )
      setTimeout(() => {
        setIsTransitioning(false)
      }, 50)
    }, 600)
  }

  // Auto-play disabled since we only have one image now
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     handleNext()
  //   }, 10000)

  //   return () => clearInterval(interval)
  // }, [currentIndex])

  const goToPrevious = () => {
    handlePrevious()
  }

  const goToNext = () => {
    handleNext()
  }

  return (
    <div className="home">
      <div className="home-image-container">
        {images.map((image, index) => (
          <div
            key={index}
            className={`image-wrapper ${index === currentIndex ? 'active' : ''} ${isTransitioning && index === currentIndex ? 'zooming-out' : ''}`}
          >
            <img
              src={image}
              alt={`Home ${index + 1}`}
              className={`home-image ${isTransitioning && index === currentIndex ? 'zoom-out' : ''}`}
              loading="eager"
            />
          </div>
        ))}
        <div className="home-content">
          <h1 className="home-title">Organic Herb Tea everyone will love</h1>
          <p className="home-subtitle">we deliver all natural tea to you, anytime anywhere</p>
          <button className="home-button">Discover your tea</button>
        </div>
        {images.length > 1 && (
          <>
            <button className="carousel-button carousel-button-left" onClick={goToPrevious}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6"></path>
              </svg>
            </button>
            <button className="carousel-button carousel-button-right" onClick={goToNext}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"></path>
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default Home

