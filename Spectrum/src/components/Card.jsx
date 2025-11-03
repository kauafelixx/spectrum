import React from 'react'


function Card({image, title, onClick}) {
    
  return (
    <div className="card" onClick={onClick}>
      <img src={image} alt={title} />
      <div className="card-title">{title}</div>
    </div>
  )
}

export default Card