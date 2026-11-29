import React from 'react'
import posterSahachari from '../assets/poster-sahachari.jpg'
import posterMembers from '../assets/poster-members.jpg'
import posterThanaloram from '../assets/poster-thanaloram.jpg'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__header animate-on-scroll">
          <span className="about__label">Who We Are</span>
          <h2 className="about__title">About Our Shaka Unit</h2>
          <div className="about__title-bar"></div>
        </div>

        <div className="about__grid">
          <div className="about__text animate-on-scroll">
            <p>
              <span className="skssf-wordmark">SKSSF</span> Madrasa Shaka Unit is a vibrant community dedicated to Islamic
              education and spiritual growth. Our unit brings together students,
              teachers, and community members to foster a nurturing environment
              for learning and development.
            </p>
            <p>
              Established with the vision of empowering the youth through
              knowledge, our Shaka unit operates multiple venues across the
              region, offering comprehensive Madrasa education along with
              extracurricular activities that build character and community bonds.
            </p>

            <div className="about__features">
              <div className="about__feature">
                <div className="about__feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                  </svg>
                </div>
                <div>
                  <h4>Islamic Education</h4>
                  <p>Comprehensive Quran and Islamic studies curriculum</p>
                </div>
              </div>

              <div className="about__feature">
                <div className="about__feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <div>
                  <h4>Community Building</h4>
                  <p>Events and activities that strengthen bonds</p>
                </div>
              </div>

              <div className="about__feature">
                <div className="about__feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                </div>
                <div>
                  <h4>Youth Empowerment</h4>
                  <p>Nurturing future leaders through mentorship</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about__visual animate-on-scroll">
            <div className="about__card-stack">
              <div className="about__card about__card--green" tabIndex={0}>
                <img
                  src={posterSahachari}
                  alt="SKSSF Sahachari Relief Cell Madrasa Unit Contribution"
                  className="about__card-img"
                />
              </div>
              <div className="about__card about__card--blue" tabIndex={0}>
                <img
                  src={posterMembers}
                  alt="SKSSF Thaliparamb Madrasa Sakha 32 Members Campaign"
                  className="about__card-img"
                />
              </div>
              <div className="about__card about__card--white" tabIndex={0}>
                <img
                  src={posterThanaloram}
                  alt="SKSSF Thanaloram Shaka Campaign"
                  className="about__card-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
