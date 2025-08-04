import React from 'react'
import pricingimage from '../Assets/pricingimage.jpg'
function Pricing() {
  return (
    <div className='w-full flex justify-center mt-24'>
    <div
      style={{
        backgroundImage: `url(${pricingimage})`,
        // backgroundSize: "cover",
        backgroundRepeat : "no-repeat",
        backgroundPosition: "center",
        height: "150vh",
      }}
      className="w-3/4 z-10 h-[1100px] "
    >
        <h3 className='text-white z-20 text-center mt-[19%] text-5xl font-semibold'> Pricing</h3>
        <h3 className='text-3xl  font-bold mt-28 text-center' style={{
            wordSpacing: "1px",
            background:
              "linear-gradient(90deg, rgb(168, 237, 234) 0%, rgb(254, 214, 227) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>Prices starting at $0.025 per minute</h3>
          <p className='text-center text-md font-semibold mt-2 text-gray-400'>Transparent pricing: No hidden fees.</p>
          <div className="flex mt-6 gap-x-3 justify-center"> 
                <button className='px-4 py-3 text-cyan-300 rounded-lg bg-black font-semibold border-2 border-cyan-300 hover:bg-cyan-300 hover:text-black'>Contact Sales to Learn More</button>
                <button className='px-4 py-3 text-cyan-300 rounded-lg bg-black font-semibold border-2 border-cyan-300 hover:bg-cyan-300 hover:text-black'>Claim your First 100 recordings free credit</button>
          </div>
    </div>
  </div>
  )
}

export default Pricing
