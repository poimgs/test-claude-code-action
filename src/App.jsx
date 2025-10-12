import './App.css'

function App() {
  return (
    <div className="landing-page">
      <header className="header">
        <h1 className="cafe-name">Koki</h1>
        <p className="tagline">A cozy corner for coffee lovers</p>
      </header>

      <main className="main-content">
        <section className="hero">
          <p className="welcome-text">
            Welcome to a place where every cup tells a story.
            Handcrafted coffee, homemade pastries, and warm conversations.
          </p>
        </section>

        <section className="info-section">
          <div className="info-card">
            <h2>Hours</h2>
            <p>Monday - Friday: 7am - 7pm</p>
            <p>Saturday - Sunday: 8am - 8pm</p>
          </div>

          <div className="info-card">
            <h2>Location</h2>
            <p>Visit us at our cozy location</p>
            <p>in the heart of the city</p>
          </div>

          <div className="info-card">
            <h2>Connect</h2>
            <p>Follow our journey</p>
            <p>@kokicafe</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2025 Koki Cafe. Made with love.</p>
      </footer>
    </div>
  )
}

export default App
