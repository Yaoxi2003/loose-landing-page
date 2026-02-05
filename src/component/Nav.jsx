import {icons, desktop, mobile} from '../assets/images/Img.jsx'

const Nav = ({menuOpen, toggleMenu}) => {
  return (
    <>
      {/* menubar open background */}
    { menuOpen &&
      <div className='fixed inset-0 bg-black z-2 lg:hidden' aria-hidden="true"></div>
    }

      <nav className='flex justify-between align-center relative z-3' aria-label="Primary navigation">
        <img src={icons.logo} alt="Loopstudios home" />

        {/* mobile screen navbar */}
        <button onClick={toggleMenu} className='lg:hidden' aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu">
          {
            menuOpen ? 
            <img src={icons.iconClose} alt="" aria-hidden="true"/>
            :
            <img src={icons.iconHamburger} alt="" aria-hidden="true"/>
          }
            
        </button>

        {/* desktop screen navbar */}
        <ul className='align-center gap-8 hidden lg:flex' role="list">
          <li className='link-style' role="listitem"><a href="#Hero">About</a></li>
          <li className='link-style' role="listitem"><a href="#">Careers</a></li>
          <li className='link-style' role="listitem"><a href="#Gallery">Events</a></li>
          <li className='link-style' role="listitem"><a href="#">Products</a></li>
          <li className='link-style' role="listitem"><a href="#">Support</a></li>
        </ul>
      </nav>
      
      {/* mobile menu */}
      {
        menuOpen && (
          <nav className='relative z-3 lg:hidden' aria-label="Mobile navigation" id="mobile-menu">
            <ul className='flex flex-col items-left gap-5 py-20' role="list">
              <li className='hidden-link-style' role="listitem"><a href="#Hero">About</a></li>
              <li className='hidden-link-style' role="listitem"><a href="#">Careers</a></li>
              <li className='hidden-link-style' role="listitem"><a href="#Gallery">Events</a></li>
              <li className='hidden-link-style' role="listitem"><a href="#">Products</a></li>
              <li className='hidden-link-style' role="listitem"><a href="#">Support</a></li>
            </ul>
          </nav>
        )
      }

    
    </>


  )
}

export default Nav