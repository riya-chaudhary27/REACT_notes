import React from 'react'
import "./Hero.css"
import Card from '../Card/Card'
import elep from "../../assets/image1.jpg"
import fox from "../../assets/image2.jpg"
import lion from "../../assets/image3.jpg"



function Hero() {
  return (
    <div className='hero'>
      <Card imageUrl={elep} name="Elephant" identity="Idenity: big"/>
      <Card imageUrl={fox} name="Fox" identity="Identity: clever"/>
      <Card imageUrl={lion} name="Lion"  identity="Identity: king"/>
    </div>
  )
}

export default Hero
