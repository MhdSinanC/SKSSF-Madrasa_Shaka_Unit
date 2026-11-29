import React, { useRef, useState, useEffect, useCallback } from 'react'
import './Members.css'

const membersData = [
  {
    id: 1,
    name: 'Muhammad Ashraf',
    position: 'Shakha President',
    avatar: null,
    color: '#006B3F',
  },
  {
    id: 2,
    name: 'Abdul Rahman',
    position: 'Vice President',
    avatar: null,
    color: '#003DA5',
  },
  {
    id: 3,
    name: 'Faisal Kareem',
    position: 'General Secretary',
    avatar: null,
    color: '#006B3F',
  },
  {
    id: 4,
    name: 'Ibrahim Nizar',
    position: 'Joint Secretary',
    avatar: null,
    color: '#003DA5',
  },
  {
    id: 5,
    name: 'Safwan Ali',
    position: 'Treasurer',
    avatar: null,
    color: '#006B3F',
  },
  {
    id: 6,
    name: 'Haris Mohammed',
    position: 'Education Secretary',
    avatar: null,
    color: '#003DA5',
  },
  {
    id: 7,
    name: 'Yasir Arafath',
    position: 'Arts Secretary',
    avatar: null,
    color: '#006B3F',
  },
  {
    id: 8,
    name: 'Noufal Rasheed',
    position: 'Media Coordinator',
    avatar: null,
    color: '#003DA5',
  },
  {
    id: 9,
    name: 'Anwar Sadiq',
    position: 'Sports Secretary',
    avatar: null,
    color: '#006B3F',
  },
  {
    id: 10,
    name: 'Shafeeq Noor',
    position: 'Welfare Secretary',
    avatar: null,
    color: '#003DA5',
  },
]

// Generate SVG avatar with initials
const AvatarSVG = ({ name, color, size = 120 }) => {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const lighter = color === '#006B3F' ? '#00894F' : '#1A5BC4'

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`grad-${name.replace(/\s/g, '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} />
          <stop offset="100%" stopColor={lighter} />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill={`url(#grad-${name.replace(/\s/g, '')})`} />
      {/* Person silhouette */}
      <circle cx="60" cy="42" r="18" fill="rgba(255,255,255,0.2)" />
      <ellipse cx="60" cy="85" rx="28" ry="20" fill="rgba(255,255,255,0.15)" />
      {/* Initials */}
      <text
        x="60"
        y="65"
        textAnchor="middle"
        fill="white"
        fontSize="32"
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="700"
      >
        {initials}
      </text>
    </svg>
  )
}

const MemberCard = ({ member }) => {
  return (
    <div className="member-card">
      <div className="member-card__avatar-wrapper">
        <div className="member-card__avatar-ring" style={{ borderColor: member.color }}>
          <div className="member-card__avatar">
            <AvatarSVG name={member.name} color={member.color} />
          </div>
        </div>
        <div className="member-card__badge" style={{ background: member.color }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>
      </div>
      <h3 className="member-card__name">{member.name}</h3>
      <span className="member-card__position" style={{ color: member.color }}>
        {member.position}
      </span>
    </div>
  )
}

const Members = () => {
  const trackRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const animationRef = useRef(null)
  const speedRef = useRef(0.5) // pixels per frame

  // Auto-scroll animation
  const animate = useCallback(() => {
    if (trackRef.current && !isPaused && !isDragging) {
      trackRef.current.scrollLeft += speedRef.current

      // Reset scroll when reaching the duplicated content
      const halfScroll = trackRef.current.scrollWidth / 2
      if (trackRef.current.scrollLeft >= halfScroll) {
        trackRef.current.scrollLeft = 0
      }
    }
    animationRef.current = requestAnimationFrame(animate)
  }, [isPaused, isDragging])

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [animate])

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    setIsDragging(true)
    setStartX(e.pageX - trackRef.current.offsetLeft)
    setScrollLeft(trackRef.current.scrollLeft)
    trackRef.current.style.cursor = 'grabbing'
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - trackRef.current.offsetLeft
    const walk = (x - startX) * 1.5
    trackRef.current.scrollLeft = scrollLeft - walk
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    if (trackRef.current) {
      trackRef.current.style.cursor = 'grab'
    }
  }

  // Touch handlers
  const handleTouchStart = (e) => {
    setIsDragging(true)
    setStartX(e.touches[0].pageX - trackRef.current.offsetLeft)
    setScrollLeft(trackRef.current.scrollLeft)
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return
    const x = e.touches[0].pageX - trackRef.current.offsetLeft
    const walk = (x - startX) * 1.5
    trackRef.current.scrollLeft = scrollLeft - walk
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  // Duplicate members for infinite scroll effect
  const duplicatedMembers = [...membersData, ...membersData]

  return (
    <section id="members" className="members">
      <div className="container">
        <div className="members__header animate-on-scroll">
          <span className="members__label">Our Team</span>
          <h2 className="members__title">Meet the Leadership</h2>
          <div className="members__title-bar"></div>
          <p className="members__subtitle">
            Dedicated individuals guiding our Shaka unit towards excellence
          </p>
        </div>
      </div>

      <div
        className="members__carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false)
          setIsDragging(false)
        }}
      >
        <div className="members__carousel-fade members__carousel-fade--left"></div>
        <div className="members__carousel-fade members__carousel-fade--right"></div>

        <div
          className={`members__track ${isDragging ? 'members__track--dragging' : ''}`}
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {duplicatedMembers.map((member, index) => (
            <MemberCard key={`${member.id}-${index}`} member={member} />
          ))}
        </div>
      </div>


    </section>
  )
}

export default Members
