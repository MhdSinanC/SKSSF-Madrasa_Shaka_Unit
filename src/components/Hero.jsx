import React from 'react'
import SKSSFFlag from './SKSSFFlag'
import SilkRibbonCanvas from './SilkRibbonCanvas'
import './Hero.css'

const PARTICLES = [
  { id: 1, left: '12%', size: 5, delay: '0s', duration: '12s' },
  { id: 2, left: '26%', size: 3, delay: '2.4s', duration: '15s' },
  { id: 3, left: '42%', size: 6, delay: '1.2s', duration: '13s' },
  { id: 4, left: '64%', size: 4, delay: '3.8s', duration: '16s' },
  { id: 5, left: '78%', size: 5, delay: '0.8s', duration: '11.5s' },
  { id: 6, left: '89%', size: 3, delay: '3.1s', duration: '14.5s' },
]

const Hero = () => {
  return (
    <section id="home" className="hero">
      {/* Subtle geometric lattice overlay */}
      <div className="hero__pattern" aria-hidden="true"></div>

      {/* Light, non-interactive ambient aurora glows & volumetric sheen */}
      <div className="hero__ambient" aria-hidden="true">
        <div className="hero__aurora hero__aurora--emerald"></div>
        <div className="hero__aurora hero__aurora--sapphire"></div>
        <div className="hero__aurora hero__aurora--teal"></div>
        <div className="hero__light-beam"></div>
      </div>

      {/* Rising subtle luminous particles */}
      <div className="hero__particles" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="hero__particle"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Live air-blown connected SKSSF flag ribbon flowing top-right to bottom-left */}
      <SilkRibbonCanvas />

      {/* Soft center contrast halo so foreground title & flag project cleanly */}
      <div className="hero__center-vignette" aria-hidden="true"></div>

      <div className="hero__content container">
        <div className="hero__flag-wrapper">
          <div className="hero__flag-breeze">
            <SKSSFFlag width={190} height="auto" className="hero__flag" />
          </div>
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">
            <span className="skssf-wordmark">SKSSF</span> Madrasa
          </span>
          <span className="hero__title-accent">Shaka Unit</span>
        </h1>

        <div className="hero__tagline-wrapper">
          <span className="hero__tagline-ornament" aria-hidden="true"></span>
          <p className="hero__tagline" lang="ml">
            <span className="tagline-word--blue">വിജ്ഞാനം,</span>{' '}
            <span className="tagline-word--white">വിനയം,</span>{' '}
            <span className="tagline-word--green">സേവനം</span>
          </p>
          <span className="hero__tagline-ornament" aria-hidden="true"></span>
        </div>

        <div className="hero__actions">
          <a href="#about" className="hero__btn hero__btn--primary">
            Discover More
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
          </a>
          <a href="#members" className="hero__btn hero__btn--secondary">
            Meet Our Team
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
