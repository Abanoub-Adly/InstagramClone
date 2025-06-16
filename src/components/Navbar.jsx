import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faUser as regularUser } from '@fortawesome/free-regular-svg-icons';
import { faHeart as regularHeart } from '@fortawesome/free-regular-svg-icons'; 
import { faTelegram } from '@fortawesome/free-brands-svg-icons';
import { faCompass } from '@fortawesome/free-regular-svg-icons';
import './navbar.css'
function Navbar() {
    return (
        <div className='navbar'>
        <div className='container'>
        <div className='text-content'>
        <FontAwesomeIcon icon={faInstagram} size="1x" color="#000" />
        <span>Instgram</span>
        </div>
        <div className='btn'>
        <input type='text'></input>
        </div>
        <div className='icons-content'>
        <FontAwesomeIcon icon={regularUser} size="1x" color="#333" />
        <FontAwesomeIcon icon={regularHeart} size="1x" color="#333" />
        <FontAwesomeIcon icon={faTelegram} size="1x" color="#333" />
        <FontAwesomeIcon icon={faCompass} size="1x" color="#333" />
        </div>
        </div>
        </div>
    )
}

export default Navbar
