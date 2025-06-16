import React from 'react'
import profile from '../assets/72846bf0-263d-47c7-a838-8c83a1d28913.jpg'
import gragas from '../assets/gragas-3782853_1280.jpg'
import './message.css'
function Message() {
    const data = new Date()
    return (
        <div className='message'>
        <div className='profile'>
        <div className='profile-image'>
        <img src= {profile} />
        </div>
        <div className='profile-text'>
        <p>Abanoub</p>
        <p>Adly</p>
        </div>
        </div>
        <div className='message-info'>
        <p>sugestoes para voce</p>
        <p>ver tudo</p>
        </div>
        <div className='contact-info'>
        <div className='box-info'>
        <div className='box'>
        <div className='image'>
        <img src ={gragas} />
        </div>
        <div className='text'>
        <p>sugestoes para voce</p>
        <p>ver tudo</p>
        </div>
        </div>
        <div className='btn'>Sequir</div>
        </div>
        <div className='box-info'>
        <div className='box'>
        <div className='image'>
        <img src ={gragas} />
        </div>
        <div className='text'>
        <p>sugestoes para voce</p>
        <p>ver tudo</p>
        </div>
        </div>
        <div className='btn'>Sequir</div>
        </div>
        <div className='box-info'>
        <div className='box'>
        <div className='image'>
        <img src ={gragas} />
        </div>
        <div className='text'>
        <p>sugestoes para voce</p>
        <p>ver tudo</p>
        </div>
        </div>
        <div className='btn'>Sequir</div>
        </div>
        <div className='box-info'>
        <div className='box'>
        <div className='image'>
        <img src ={gragas} />
        </div>
        <div className='text'>
        <p>sugestoes para voce</p>
        <p>ver tudo</p>
        </div>
        </div>
        <div className='btn'>Sequir</div>
        </div>
        <div className='box-info'>
        <div className='box'>
        <div className='image'>
        <img src ={gragas} />
        </div>
        <div className='text'>
        <p>sugestoes para voce</p>
        <p>ver tudo</p>
        </div>
        </div>
        <div className='btn'>Sequir</div>
        </div>
        </div>
        <p className='footer'>{data.getFullYear()} all rights reseved</p>
        </div>
    )
}

export default Message
