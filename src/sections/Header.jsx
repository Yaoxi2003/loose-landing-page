import {icons, desktop, mobile} from '../assets/images/Img.jsx'

function Header({children}) {
  return (
    <div className="container-pro pd-md">
      <picture className="absolute inset-0 -z-3 h-full">
        <source media='(min-width: 640px)' srcSet={desktop.hero} />
        <img src={mobile.hero} alt="Hero section background" className='w-full object-cover h-full'/>
      </picture>
      <div className="absolute inset-0 -z-2 bg-black/50" aria-hidden="true"></div>
      {children}
    </div>

  )
}

export default Header