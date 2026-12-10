import './App.css'
import { content } from './content'
import Waitlist from './components/Waitlist'

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 48 }, (_, index) => (
        <span
          key={index}
          style={{
            '--left': `${(index * 37 + 11) % 100}%`,
            '--size': `${4 + (index % 4) * 2}px`,
            '--duration': `${8 + (index % 7) * 1.15}s`,
            '--delay': `${-((index * 0.73) % 12)}s`,
            '--drift': `${-28 + (index % 9) * 7}px`,
            '--opacity': `${0.45 + (index % 5) * 0.1}`,
          }}
        />
      ))}
    </div>
  )
}

function App() {
  return (
    <>
      <Snowfall />
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={content.header.brand}>
            {content.header.brand}
          </a>
          <nav className="nav" aria-label={content.header.navLabel}>
            {content.header.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{content.hero.eyebrow}</p>
              <h1>{content.hero.title}</h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="primary-button" href={content.hero.ctaHref}>
                {content.hero.cta}
              </a>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="bowl bowl-back"></div>
              <div className="bowl bowl-front">
                <span></span>
              </div>
              <div className="leaf leaf-one"></div>
              <div className="leaf leaf-two"></div>
            </div>
          </div>
        </section>

        <section className="section section-soft" id="problems">
          <div className="section-inner">
            <div className="section-heading">
              <h2>{content.problems.title}</h2>
              <p>{content.problems.description}</p>
            </div>
            <div className="card-grid problem-grid">
              {content.problems.cards.map((card) => (
                <article className="card problem-card" key={card.title}>
                  <span className="card-icon">{card.icon}</span>
                  <h3>{card.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how-it-works">
          <div className="section-inner">
            <div className="section-heading">
              <h2>{content.howItWorks.title}</h2>
              <p>{content.howItWorks.description}</p>
            </div>
            <div className="card-grid">
              {content.howItWorks.cards.map((card) => (
                <article className="card feature-card" key={card.title}>
                  <span className="feature-number">{card.icon}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-inner">
            <div className="section-heading">
              <h2>{content.faq.title}</h2>
              <p>{content.faq.description}</p>
            </div>
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-warm" id="benefits">
          <div className="section-inner">
            <div className="section-heading">
              <h2>{content.benefits.title}</h2>
              <p>{content.benefits.description}</p>
            </div>
            <div className="benefit-list">
              {content.benefits.cards.map((card) => (
                <article className="benefit-item" key={card.title}>
                  <span>{card.icon}</span>
                  <h3>{card.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="waitlist-section" id="waitlist">
          <Waitlist />
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <strong>{content.footer.brand}</strong>
          <span>{content.footer.copy}</span>
        </div>
      </footer>
    </>
  )
}

export default App
