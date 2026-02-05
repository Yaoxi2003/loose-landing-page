import {icons, desktop, mobile} from '../assets/images/Img.jsx'
import Button from '../component/Button.jsx'
const Gallery = () => {

  const images = [
    {
      desktop: desktop.deepEarth,
      mobile: mobile.deepEarth,
      title: 'deep earth'
    },
    {
      desktop: desktop.nightArcade,
      mobile: mobile.nightArcade,
      title: 'night arcade'
    },
    {
      desktop: desktop.soccerTeam,
      mobile: mobile.soccerTeam,
      title: 'soccer team vr'
    },
    {
      desktop: desktop.grid,
      mobile: mobile.grid,
      title: 'the grid'
    },
    {
      desktop: desktop.fromAbove,
      mobile: mobile.fromAbove,
      title: 'from up above vr'
    },
    {
      desktop: desktop.pocketBorealis,
      mobile: mobile.pocketBorealis,
      title: 'pocket borealis'
    },
    {
      desktop: desktop.curiosity,
      mobile: mobile.curiosity,
      title: 'The curiosity'
    },
    {
      desktop: desktop.fisheye,
      mobile: mobile.fisheye,
      title: 'make it fisheye'
    }
  ]

  const gridList = images.map((image, index) => (
    <div key={index} className='relative h-[120px] lg:h-[450px]
                                cursor-pointer hover:opacity-80 transition-opacity duration-300' role="link" tabIndex="0" aria-label={`${image.title} gallery item`}>
      <picture className='w-full h-full'>
        <source media='(min-width: 1024px)' srcSet={image.desktop} />
        <img src={image.mobile} alt="" aria-hidden="true" className='w-full h-full object-cover' />
      </picture>

      <h3 className='absolute bottom-[10%] left-[10%] max-w-[9ch]'>{image.title}</h3>
    </div>
  ))


  return (
    <>
    <div className='lg:flex justify-between items-center mb-8 lg:mb-12'>
      <h2 className='text-center' id="Gallery">our creations</h2>
      <div className='hidden lg:block'>
        <Button aria-label="See all gallery items">see all</Button>
      </div>
    </div>

    <div className='flex flex-col gap-5 lg:gap-8 lg:grid lg:grid-cols-4 mb-8' role="list">
      {gridList}
    </div>

    <div className='lg:hidden text-center'>
      <Button aria-label="See all gallery items">see all</Button>
    </div>


    </>
  )
}

export default Gallery