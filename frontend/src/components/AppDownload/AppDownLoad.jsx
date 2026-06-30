import React from 'react'
import "./AppDownLoad.css"
import { assets } from '../../assets/assets'

const AppDownLoad = () => {
  return (
    <div className='app-download' id='app-download'>
        <p>For Better Experience Download <br />Tomato App</p>
        <div className="app-download-platforms">
<a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
        >

            <img src={assets.play_store} alt=" Google Play" />

            </a>

             <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
        >
            <img src={assets.app_store} alt="App Store" />
            </a>
        </div>


      
    </div>
  )
}

export default AppDownLoad


