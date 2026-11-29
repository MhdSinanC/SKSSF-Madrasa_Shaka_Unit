import React from 'react'
import flagImg from '../assets/skssf-flag.png'

const SKSSFFlag = ({ width = 180, height = 'auto', className = '' }) => {
  return (
    <img
      src={flagImg}
      alt="SKSSF Official Flag"
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        objectFit: 'contain',
        display: 'block',
      }}
      className={className}
    />
  )
}

export default SKSSFFlag
