import React from 'react'
import {icons} from '../assets/images/Img.jsx'

export default function Footer() {
  const mobileFooter = (
    <div className='container-pro pd-sm
    text-center flex flex-col items-center gap-4'>
      <img src={icons.logo} alt="Loopstudios Logo" className='max-w-[144px]' aria-label="Loopstudios home"/>
      <nav aria-label="Footer navigation">
        <ul className='flex flex-col items-center gap-4 mb-6' role="list">
          <li><a href="#" className='link-style'>About</a></li>
          <li><a href="#" className='link-style'>Careers</a></li>
          <li><a href="#" className='link-style'>Events</a></li>
          <li><a href="#" className='link-style'>Products</a></li>
          <li><a href="#" className='link-style'>Support</a></li>
        </ul>
      </nav>
      <div className='flex items-center gap-4' role="list" aria-label="Social media links">
        <a href="#" aria-label="Visit us on Facebook" role="listitem"><img src={icons.iconFacebook} alt="" aria-hidden="true" /></a>
        <a href="#" aria-label="Visit us on Twitter" role="listitem"><img src={icons.iconTwitter} alt="" aria-hidden="true" /></a>
        <a href="#" aria-label="Visit us on Pinterest" role="listitem"><img src={icons.iconPinterest} alt="" aria-hidden="true" /></a>
        <a href="#" aria-label="Visit us on Instagram" role="listitem"><img src={icons.iconInstagram} alt="" aria-hidden="true" /></a>
      </div>
      
      <p className='text-center text-t7 text-grey200/50'>&copy; 2021 Loopstudios. All rights reserved.</p>
    </div>
  )

  const desktopFooter = (
    <div className='container-pro pd-sm
      flex flex-col gap-8'>
      <div className='flex justify-between items-center'>
        <img src={icons.logo} alt="Loopstudios Logo" className='max-w-[144px]' aria-label="Loopstudios home"/>
        <div className='flex items-center gap-4' role="list" aria-label="Social media links">
          <a href="#" aria-label="Visit us on Facebook" role="listitem"><img src={icons.iconFacebook} alt="" aria-hidden="true" /></a>
          <a href="#" aria-label="Visit us on Twitter" role="listitem"><img src={icons.iconTwitter} alt="" aria-hidden="true" /></a>
          <a href="#" aria-label="Visit us on Pinterest" role="listitem"><img src={icons.iconPinterest} alt="" aria-hidden="true" /></a>
          <a href="#" aria-label="Visit us on Instagram" role="listitem"><img src={icons.iconInstagram} alt="" aria-hidden="true" /></a>
        </div>
      </div>

      <div className='flex justify-between items-center'>
        <nav aria-label="Footer navigation">
          <ul className='flex items-center gap-6' role="list">
            <li role="listitem"><a href="#" className='link-style'>About</a></li>
            <li role="listitem"><a href="#" className='link-style'>Careers</a></li>
            <li role="listitem"><a href="#" className='link-style'>Events</a></li>
            <li role="listitem"><a href="#" className='link-style'>Products</a></li>
            <li role="listitem"><a href="#" className='link-style'>Support</a></li>
          </ul>
        </nav>
        <p className='text-center text-t7 text-grey200/50'>&copy; 2021 Loopstudios. All rights reserved.</p>
      </div>
    </div>
  )


  return (
    <>
      <div className='sm:hidden'>
        {mobileFooter}
      </div>
    
      <div className='hidden sm:block'>
        {desktopFooter}
      </div>
    </>

  )
}
