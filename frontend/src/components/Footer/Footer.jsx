import React from 'react'
import "./Footer.css"
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
<div className="footer-content">


    {/* left */}

    <div className="footer-content-left">
        <img src={assets.logo} alt="" />
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit nisi quia placeat provident adipisci. Sunt, consectetur eaque. Pariatur laborum exercitationem debitis est ipsam ut, quas minus accusantium, illum ex rem?</p>
        {/* footer social icons */}
        <div className="footer-social-icons">
 <a
    href="https://facebook.com"
    target="_blank"
    rel="noopener noreferrer"
  >

            <img src={assets.facebook_icon} alt="" />

</a>

          <a
    href="https://twitter.com"
    target="_blank"
    rel="noopener noreferrer"
  >

            <img src={assets.twitter_icon} alt="" />


</a>
 
     <a
          href="https://linkedin.com"
           target="_blank"
          rel="noopener noreferrer"
             >
            <img src={assets.linkedin_icon} alt="" />
            </a>
        </div>

    </div>


    {/* center */}
    <div className="footer-content-center">
      <h2>COMPANY</h2>
      <ul>
        <li>Home</li>
        <li>About us</li>
        <li> Delivery</li>
        <li>Privacy policy</li>

      </ul>
      
    </div>


    {/* right */}

    <div className="footer-content-right">
<h2>GET IN TOUCH</h2>
<ul>
    <li>+25-47-69-56-78</li>
    <li>contact@tomato.com</li>
</ul>
    </div>
    
</div>
<hr/>
<p className='footer-copyright'>
    Copyright 2024  &copy; Tomato.com - All Right Reversed.
 </p>
      
    </div>
  )
}

export default Footer
