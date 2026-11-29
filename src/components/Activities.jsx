import React from 'react'
import './Activities.css'

const activitiesData = [
  {
    id: 1,
    title: 'Quran Study Circles',
    description: 'Weekly halaqah sessions focusing on Quran recitation, tajweed, and tafseer with experienced teachers.',
    schedule: 'Every Friday',
    icon: '📖',
  },
  {
    id: 2,
    title: 'Islamic Seminars',
    description: 'Monthly seminars on various Islamic topics featuring renowned scholars and community leaders.',
    schedule: 'Monthly',
    icon: '🎤',
  },
  {
    id: 3,
    title: 'Youth Leadership Camp',
    description: 'Annual residential camp designed to develop leadership skills and Islamic values in young minds.',
    schedule: 'Annual',
    icon: '⛺',
  },
  {
    id: 4,
    title: 'Community Iftar',
    description: 'Organizing community iftar during Ramadan, bringing together families for shared meals and prayers.',
    schedule: 'Ramadan',
    icon: '🌙',
  },
  {
    id: 5,
    title: 'Charity Drives',
    description: 'Regular charity collection and distribution programs supporting underprivileged families in the area.',
    schedule: 'Quarterly',
    icon: '🤝',
  },
  {
    id: 6,
    title: 'Sports & Cultural Fest',
    description: 'Inter-unit sports competitions and cultural exhibitions promoting healthy competition and talent.',
    schedule: 'Bi-annual',
    icon: '🏆',
  },
]

const Activities = () => {
  return (
    <section id="activities" className="activities">
      <div className="container">
        <div className="activities__header animate-on-scroll">
          <span className="activities__label">What We Do</span>
          <h2 className="activities__title">Activities & Programs</h2>
          <div className="activities__title-bar"></div>
          <p className="activities__subtitle">
            Engaging programs that inspire, educate, and unite our community
          </p>
        </div>

        <div className="activities__grid">
          {activitiesData.map((activity, index) => (
            <div
              key={activity.id}
              className="activity-card animate-on-scroll"
              style={{ transitionDelay: `${index * 0.08}s` }}
            >
              <div className="activity-card__icon">{activity.icon}</div>
              <div className="activity-card__content">
                <h3 className="activity-card__title">{activity.title}</h3>
                <p className="activity-card__description">{activity.description}</p>
                <span className="activity-card__schedule">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {activity.schedule}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Activities
