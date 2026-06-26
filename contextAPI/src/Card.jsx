import React from 'react'
import { useContext } from 'react'
import { HindiKahani } from './context/Story'

function Card() {
    let s= useContext(HindiKahani)

  return (
    <div>
        <h1>name: {s.name}</h1>
      <h1>storyline : {s.storyline}</h1>
    </div>
  )
}

export default Card
