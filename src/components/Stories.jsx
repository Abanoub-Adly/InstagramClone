
import React from 'react'
import mario from '../assets/mario-1558012_1280.jpg'
import gragas from '../assets/gragas-3782853_1280.jpg'
import  different from '../assets/different-nationalities-1743392_1280.jpg'
import './stories.css'
function Stories() {
    return (
        <div className='stories'>
        <div className='story'>
        <div className='image'>
        <img src= {mario} />
        </div>
        <span>mario</span>
        </div>
        <div className='story'>
        <div className='image'>
        <img src= {gragas} />
        </div>
        <span>gragas</span>
        </div>
        <div className='story'>
        <div className='image'>
        <img src= {different} />
        </div>
        <span>different</span>
        </div>
        <div className='story'>
        <div className='image'>
        <img src= {mario} />
        </div>
        <span>mario</span>
        </div>
        <div className='story'>
        <div className='image'>
        <img src= {gragas} />
        </div>
        <span>gragas</span>
        </div>
        <div className='story'>
        <div className='image'>
        <img src= {different} />
        </div>
        <span>different</span>
        </div>
        </div>
    )
}

export default Stories
