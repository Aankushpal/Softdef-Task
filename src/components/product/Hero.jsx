import React from 'react'

const Hero = () => {
  return (
  <div className='w-full flex flex-row items-center justify-between px-2 sm:px-4 md:pl-24 py-4 md:py-12 rounded bg-[#40BFFF] text-[#fff]'>
      <div className='w-1/2 flex flex-col items-start justify-center pr-2'>
        <h1 className='text-base sm:text-xl md:text-3xl font-bold'>Adidas Men Running Sneakers</h1>
        <p className='text-xs sm:text-sm md:text-base mt-2'>Performance and design. Taken right to the edge.</p>
      </div>
      <div className='w-1/2 flex justify-center items-center'>
        <div className=' sm:w-[128vw] sm:h-[25vw] md:w-[28vw] md:h-[15vw] transform -rotate-y-180'>
          <img className='w-full h-full object-contain' src="/images/Shoe.png" alt="Sneaker" />
        </div>
      </div>
    </div>
  )
}

export default Hero