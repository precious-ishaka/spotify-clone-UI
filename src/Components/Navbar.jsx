import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate()
  return (
<>
    <div className='w-full flex justify-between items-center font-semibold'>
<div className='flex items-center m-1'>
<img onClick={()=>navigate(-1)} src={assets.arrow_left} className='w-8 mr-3 bg-black p-2 rounded-2xl cursor-pointer' />
<img onClick={()=>navigate(1)} src={assets.arrow_right} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' />
</div>

<div className='flex items-center gap-2'>
    <p className='bg-white text-black text-[15px] cursor-pointer px-4 py-1 rounded-2xl hidden md:block'>Explore Premium</p>
    <p className='bg-black text-white cursor-pointer text-[15px] rounded-2xl px-4 py-1'>Install App</p>
    <p className='bg-purple-500 cursor-pointer text-black size-7 flex items-center justify-center rounded-full'>P</p>
</div>
    </div>
    <div className='flex items-center gap-2 mt-4 '>
<p className='text-black bg-white px-4 py-1 rounded-2xl cursor-pointer'> All</p>
<p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'> Music</p>
<p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'> Podcasts</p>
    </div>
</>
  )
}

export default Navbar