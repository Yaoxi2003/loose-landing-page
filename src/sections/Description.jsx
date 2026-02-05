import {icons, desktop, mobile} from '../assets/images/Img.jsx'
const Description = () => {

  return (
    <div className='flex flex-col lg:flex-row gap-6 sm:gap-8 lg:items-end relative'>
      
      {/* desciption image */}
      <picture className='lg:w-[60%]'>
        <source media="(min-width: 1024px)" srcSet={desktop.interactive} />
        <img src={mobile.interactive} alt="A man wearing VR goggles is flailing his arms" className='w-full object-cover h-[280px] lg:h-[500px]' />
      </picture>

      {/* content */}
      <article className='lg:absolute lg:z-3 bottom-0 right-50 lg:w-[40%]
                          bg-white text-center lg:text-left px-4 lg:pl-20 lg:pt-20' aria-label="About Loopstudios">
        <h2>The leader in interactive VR</h2>
        <p className='opacity-50 mt-6'>
          Founded in 2011, Loopstudios has been producing world-class virtual reality projects for some of the best companies around the globe. Our award-winning creations have transformed businesses through digital experiences that bind to their brand.
        </p>
      </article>

    </div>
  )
}

export default Description