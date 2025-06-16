import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import mario from '../assets/mario-1558012_1280.jpg'
import { faEllipsisH } from '@fortawesome/free-solid-svg-icons'
import nature from '../assets/nature-3082832_1280.jpg'
import './post.css'
function Post() {
    return (
        <div className='post'>
        <div className='post-container'>
        <div className='text-content'>
        <div className='image'>
        <img src= {mario} />
        </div>
        <span>mario</span>
        </div>
        <div className='more'>
        <FontAwesomeIcon icon={faEllipsisH} size="1x" color="#333" />
        </div>
        </div>
        <div className='image'>
        <img src= {nature} />
        </div>
        </div>
    )
}

export default Post
