import { useState } from 'react'
import Nav from './component/Nav.jsx'
import Hero from './sections/Hero'
import Description from './sections/Description'
import Gallery from './sections/Gallery'
import Footer from './sections/Footer'  
import Header from './sections/Header'

import {icons, desktop, mobile} from './assets/images/Img.jsx'

function App() {

  // State value
  const [menuOpen, setMenuOpen] = useState(false)



  // functions
  function toggleMenu() {
    setMenuOpen(prev => !prev)
  }

  
  return (
    <main className='min-h-screen overflow-hidden'>

      <header className='relative' role="banner">
        <Header>
          <Nav menuOpen={menuOpen} toggleMenu={toggleMenu} />
          <Hero />
        </Header>
      </header>

      <section className='container-pro pd-lg' aria-labelledby="Hero">
        <Description />
      </section>

      <section className='container-pro pd-lg' aria-labelledby="Gallery">
        <Gallery />
      </section>

      <footer className='bg-black' role="contentinfo">
        <Footer />
      </footer>
    </main>
  )
}

export default App
