import React from 'react'

const Hero = () => {
  return (
    <div
      className="w-full h-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/hero-img-1.jpg')" }}
      children={
        <div className="absolute inset-0 bg-black/20 bg-opacity-50"></div>
      }
    >

        <div className='w-[50%] max-sm:w-full h-full'>
            
        </div>
        <div></div>
    </div>
  )
}

export default Hero