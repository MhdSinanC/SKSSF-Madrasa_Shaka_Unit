import React from 'react'
import './Venues.css'

const venuesData = [
  {
    id: 1,
    name: 'Central Masjid Hall',
    location: 'Shaka Town Center',
    description: 'Our primary venue for weekly classes and major gatherings. A spacious hall equipped with modern facilities.',
    capacity: '200+',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/>
        <path d="M12 3v4"/>
      </svg>
    ),
  },
  {
    id: 2,
    name: 'Community Learning Center',
    location: 'East Wing, Madrasa Complex',
    description: 'Dedicated classrooms for structured curriculum sessions with modern teaching tools and resources.',
    capacity: '80+',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Youth Activity Ground',
    location: 'Adjacent to Main Hall',
    description: 'An open-air space for sports events, cultural programs, and outdoor educational activities.',
    capacity: '300+',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
        <line x1="9" y1="9" x2="9.01" y2="9"/>
        <line x1="15" y1="9" x2="15.01" y2="9"/>
      </svg>
    ),
  },
  {
    id: 4,
    name: 'Library & Resource Room',
    location: 'Second Floor, Madrasa Complex',
    description: 'A quiet space housing an extensive collection of Islamic literature and reference materials.',
    capacity: '40+',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
  {
    id: 5,
    name: 'Multipurpose Seminar Hall',
    location: 'West Block, Community Center',
    description: 'Equipped with audio-visual facilities for seminars, workshops, and special events.',
    capacity: '150+',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2"/>
        <polyline points="2 17 12 22 22 17"/>
        <polyline points="2 12 12 17 22 12"/>
      </svg>
    ),
  },
]

const Venues = () => {
  return (
    <section id="venues" className="venues">
      {/* Decorative flag stripe */}
      <div className="venues__flag-stripe">
        <div className="venues__stripe venues__stripe--green"></div>
        <div className="venues__stripe venues__stripe--white"></div>
        <div className="venues__stripe venues__stripe--blue"></div>
      </div>

      <div className="container">
        <div className="venues__header animate-on-scroll">
          <span className="venues__label">Our Spaces</span>
          <h2 className="venues__title">Venues & Facilities</h2>
          <div className="venues__title-bar"></div>
          <p className="venues__subtitle">
            Well-maintained spaces where knowledge meets community
          </p>
        </div>

        <div className="venues__grid">
          {venuesData.map((venue, index) => (
            <div
              key={venue.id}
              className="venue-card animate-on-scroll"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="venue-card__icon-wrapper">
                <div className="venue-card__icon">{venue.icon}</div>
                <div className="venue-card__capacity">{venue.capacity}</div>
              </div>

              <h3 className="venue-card__name">{venue.name}</h3>
              <span className="venue-card__location">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                {venue.location}
              </span>
              <p className="venue-card__description">{venue.description}</p>

              <div className="venue-card__footer">
                <span className="venue-card__tag">Active</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Venues
