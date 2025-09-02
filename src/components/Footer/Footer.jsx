import React from 'react'
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'



const Footer = () => {
  return (
    <div className='footer'>
      <div className='footer-icons'>
        <img src={facebook_icon} alt="" ></img>
         <img src={instagram_icon} alt="" ></img>
          <img src={twitter_icon} alt="" ></img>
           <img src={youtube_icon} alt="" ></img>

      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Investor relations</li>
        <li>Jobs</li>
        <li>Terms Of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contsct Us</li>
      </ul>
      <p className='copyright-text'> 1997-2023 Netflix, Inc &copy; Kuruet</p>
      
    </div>
  )
}

export default Footer
