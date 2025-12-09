import './ServiceBanner.css'

function ServiceBanner() {
  const services = [
    {
      id: 1,
      title: "FREE SHIPPING",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
          <rect x="8" y="12" width="8" height="4"></rect>
        </svg>
      )
    },
    {
      id: 2,
      title: "100% HAND PACKED",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="8" width="18" height="12" rx="2"></rect>
          <path d="M3 8l9-4 9 4"></path>
          <path d="M9 12h6"></path>
          <path d="M12 4v4"></path>
          <circle cx="9" cy="16" r="1"></circle>
          <path d="M8 15l2-2 2 2"></path>
        </svg>
      )
    },
    {
      id: 3,
      title: "SECURED PAYMENT",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
          <line x1="1" y1="10" x2="23" y2="10"></line>
          <path d="M7 15h.01M15 15h.01"></path>
          <path d="M18 4v6"></path>
          <path d="M6 4v6"></path>
          <circle cx="19" cy="19" r="2" fill="currentColor"></circle>
          <path d="M17 19l4-4"></path>
        </svg>
      )
    },
    {
      id: 4,
      title: "QUALITY GUARANTEE",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"></path>
          <path d="M8 12l2 2 4-4"></path>
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4"></path>
        </svg>
      )
    },
    {
      id: 5,
      title: "CUSTOMER SERVICE",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
          <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
          <line x1="12" y1="19" x2="12" y2="23"></line>
          <line x1="8" y1="23" x2="16" y2="23"></line>
        </svg>
      )
    }
  ]

  return (
    <section className="service-banner-section">
      <div className="service-banner-container">
        {services.map((service, index) => (
          <div key={service.id} className="service-item">
            <div className="service-icon">{service.icon}</div>
            <div className="service-title">{service.title}</div>
            {index < services.length - 1 && <div className="service-divider"></div>}
          </div>
        ))}
      </div>
      <div className="service-banner-bottom-line"></div>
    </section>
  )
}

export default ServiceBanner

