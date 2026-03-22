import React from 'react'
import Icon from "../pictures/globe.png"
import '../style/Header.css'

const Header = () => {
  return (
    <header>
        <img src={Icon} alt="Globe-Icon" />
        <h1>my travel journal.</h1>
    </header>
  )
}

export default Header