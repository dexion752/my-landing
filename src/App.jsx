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
              <svg className="christmas-scene" viewBox="0 0 600 560" role="img">
                <defs>
                  <linearGradient id="snow-ground" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fffdf8" />
                    <stop offset="1" stopColor="#dcece3" />
                  </linearGradient>
                  <linearGradient id="santa-red" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#d93648" />
                    <stop offset="1" stopColor="#9e1d2d" />
                  </linearGradient>
                </defs>

                <circle cx="300" cy="280" r="268" fill="#edf4ef" />
                <circle cx="300" cy="280" r="268" fill="none" stroke="#fff" strokeWidth="18" />
                <path d="M32 410 C170 375 430 375 568 410 L568 560 L32 560 Z" fill="url(#snow-ground)" />

                <g className="christmas-tree" transform="translate(390 145)">
                  <rect x="72" y="208" width="24" height="92" rx="8" fill="#7a4a2a" />
                  <path d="M84 0 L18 116 L150 116 Z" fill="#174d35" />
                  <path d="M84 64 L8 174 L160 174 Z" fill="#226744" />
                  <path d="M84 116 L0 236 L168 236 Z" fill="#174d35" />
                  <g fill="#c89b3c">
                    <circle cx="84" cy="66" r="8" />
                    <circle cx="54" cy="130" r="8" />
                    <circle cx="116" cy="154" r="8" />
                    <circle cx="82" cy="204" r="8" />
                  </g>
                  <g fill="#fffdf8">
                    <circle cx="112" cy="104" r="7" />
                    <circle cx="35" cy="174" r="7" />
                    <circle cx="138" cy="206" r="7" />
                  </g>
                  <g fill="#d93648">
                    <circle cx="84" cy="112" r="7" />
                    <circle cx="91" cy="175" r="7" />
                    <circle cx="26" cy="211" r="7" />
                  </g>
                  <path d="M84 0 l12 22 h-24 Z" fill="#c89b3c" />
                </g>

                <g className="rudolph" transform="translate(48 325)">
                  <ellipse cx="82" cy="126" rx="78" ry="24" fill="#b42335" opacity=".12" />
                  <ellipse cx="76" cy="74" rx="58" ry="48" fill="#9a5a36" />
                  <rect x="42" y="102" width="22" height="82" rx="11" fill="#704329" />
                  <rect x="92" y="102" width="22" height="82" rx="11" fill="#704329" />
                  <ellipse cx="130" cy="46" rx="44" ry="36" fill="#9a5a36" />
                  <ellipse cx="166" cy="46" rx="24" ry="19" fill="#704329" />
                  <circle cx="164" cy="38" r="7" fill="#24392f" />
                  <circle cx="156" cy="32" r="5" fill="#fff" />
                  <circle cx="181" cy="39" r="10" fill="#d93648" />
                  <circle cx="181" cy="39" r="5" fill="#ffd76a" />
                  <path d="M126 18 C112 -15 84 -14 88 14" fill="none" stroke="#704329" strokeWidth="10" strokeLinecap="round" />
                  <path d="M145 14 C154 -18 178 -10 172 17" fill="none" stroke="#704329" strokeWidth="10" strokeLinecap="round" />
                  <path d="M91 38 C70 7 52 14 55 42" fill="none" stroke="#704329" strokeWidth="9" strokeLinecap="round" />
                </g>

                <g className="santa" transform="translate(118 165)">
                  <ellipse cx="122" cy="270" rx="98" ry="23" fill="#b42335" opacity=".12" />
                  <circle cx="122" cy="62" r="52" fill="#f1c7a4" />
                  <path d="M70 52 C78 4 168 -10 178 54 C151 35 98 32 70 52 Z" fill="#fffdf8" />
                  <path d="M72 50 C92 18 154 14 176 50 L164 72 L86 72 Z" fill="url(#santa-red)" />
                  <circle cx="174" cy="51" r="14" fill="#fffdf8" />
                  <circle cx="105" cy="62" r="5" fill="#24392f" />
                  <circle cx="139" cy="62" r="5" fill="#24392f" />
                  <ellipse cx="122" cy="82" rx="34" ry="23" fill="#fffdf8" />
                  <path d="M67 102 C72 66 172 66 177 102 L207 218 C168 250 74 250 37 218 Z" fill="url(#santa-red)" />
                  <rect x="38" y="152" width="168" height="24" rx="12" fill="#24392f" />
                  <rect x="112" y="152" width="34" height="24" rx="5" fill="#c89b3c" />
                  <ellipse cx="122" cy="212" rx="86" ry="25" fill="#fffdf8" />
                  <circle cx="122" cy="110" r="8" fill="#c89b3c" />
                  <circle cx="122" cy="142" r="8" fill="#c89b3c" />
                  <circle cx="122" cy="174" r="8" fill="#c89b3c" />
                  <circle cx="58" cy="108" r="18" fill="#fffdf8" />
                  <circle cx="186" cy="108" r="18" fill="#fffdf8" />
                  <rect x="18" y="226" width="208" height="42" rx="21" fill="#9e1d2d" />
                  <rect x="18" y="226" width="208" height="12" rx="6" fill="#fffdf8" />
                </g>

                <g fill="#fff" opacity=".9">
                  <circle cx="220" cy="88" r="8" />
                  <circle cx="270" cy="58" r="5" />
                  <circle cx="330" cy="96" r="7" />
                  <circle cx="368" cy="70" r="4" />
                  <circle cx="460" cy="92" r="8" />
                  <circle cx="520" cy="145" r="5" />
                </g>
              </svg>
              <span className="scene-sparkle scene-sparkle-one">✦</span>
              <span className="scene-sparkle scene-sparkle-two">✦</span>
              <span className="scene-sparkle scene-sparkle-three">✦</span>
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
