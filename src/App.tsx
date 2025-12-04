import './App.css'

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">🐕 Pawsome Shop</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Everything Your Best Friend Needs</h1>
          <p className="hero-subtitle">
            Premium dog supplies, toys, and accessories for happy, healthy pups
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Shop Now</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🛒</div>
              <h3>Wide Selection</h3>
              <p>Thousands of products from trusted brands</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>Free shipping on orders over $50</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💝</div>
              <h3>Expert Advice</h3>
              <p>Our team loves dogs as much as you do</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Quality Guaranteed</h3>
              <p>Only the best for your furry friend</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-image">🦴</div>
              <h3>Premium Dog Food</h3>
              <p className="product-description">Nutritious meals for all breeds</p>
              <p className="product-price">$29.99</p>
              <button className="btn btn-product">Add to Cart</button>
            </div>
            <div className="product-card">
              <div className="product-image">🎾</div>
              <h3>Interactive Toys</h3>
              <p className="product-description">Keep your pup entertained</p>
              <p className="product-price">$15.99</p>
              <button className="btn btn-product">Add to Cart</button>
            </div>
            <div className="product-card">
              <div className="product-image">🦮</div>
              <h3>Comfortable Leashes</h3>
              <p className="product-description">Durable and stylish designs</p>
              <p className="product-price">$24.99</p>
              <button className="btn btn-product">Add to Cart</button>
            </div>
            <div className="product-card">
              <div className="product-image">🛏️</div>
              <h3>Cozy Beds</h3>
              <p className="product-description">Perfect for rest and relaxation</p>
              <p className="product-price">$49.99</p>
              <button className="btn btn-product">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Join Our Pack!</h2>
          <p>Subscribe to get exclusive deals and tips for your furry friend</p>
          <div className="cta-form">
            <input type="email" placeholder="Enter your email" className="email-input" />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>🐕 Pawsome Shop</h3>
              <p>Your one-stop shop for all things dog-related</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#products">Products</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#about">About</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p>Email: info@pawsomeshop.com</p>
              <p>Phone: (555) 123-4567</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Pawsome Shop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
