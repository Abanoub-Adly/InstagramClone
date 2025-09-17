import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faUser as regularUser } from '@fortawesome/free-regular-svg-icons';
import { faHeart as regularHeart } from '@fortawesome/free-regular-svg-icons'; 
import { faTelegram } from '@fortawesome/free-brands-svg-icons';
import { faCompass } from '@fortawesome/free-regular-svg-icons';
import './navbar.css'
import nightMode  from'../assets/night-mode_5976766.png'
function Navbar() {
    const handleChange = ()=>{
        let modeColor = getComputedStyle(document.documentElement).getPropertyValue('--modeColor')
        if (modeColor === "white"){
            document.documentElement.style.setProperty('--modeColor','#0A0A0A')
            document.documentElement.style.setProperty('--textColor','white')
        }else{
        document.documentElement.style.setProperty('--modeColor','white')
        document.documentElement.style.setProperty('--textColor','#0A0A0A')
        }
    }
    return (
        <div className='navbar'>
        <div className='container'>
        <div className='text-content'>
        <FontAwesomeIcon icon={faInstagram} size="1x" />
        <span>Instgram</span>
        </div>
        <div className='btn'>
        <input type='text'></input>
        </div>
        <div className='icons-content'>
        <FontAwesomeIcon icon={regularUser} size="1x"/>
        <FontAwesomeIcon icon={regularHeart} size="1x"/>
        <FontAwesomeIcon icon={faTelegram} size="1x" />
        <FontAwesomeIcon icon={faCompass} size="1x"/>
        </div>
        <div className='dark' onClick={handleChange}>
        <img src= {nightMode} />
        </div>
        </div>
        </div>
    )
}

export default Navbar
