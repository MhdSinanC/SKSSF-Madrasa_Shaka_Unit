import React from 'react'
import logoImg from '../assets/skssf-logo.png'

const SKSSFLogo = ({ size = 48, className = '' }) => {
  return (
    <img
      src={logoImg}
      alt="SKSSF Logo"
      width={size}
      height={size}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        objectFit: 'cover',
        display: 'block',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.15)',
      }}
      className={className}
    />
  )
}

export default SKSSFLogo
