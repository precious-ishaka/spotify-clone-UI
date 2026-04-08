import React from 'react'
import {assets} from '../assets/assets.js'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='text-white w-[25%] p-2 flex-col gap-2 hidden lg:flex'>
      <div className='bg-[#121212] h-[15%] rounded flex flex-col justify-around'>
         <div className='flex items-center gap-3 pl-8 cursor-pointer'>
     <Link to='/'> <img  className='w-7' src={assets.home_icon} alt="" /></Link>
      <p className='font-bold'>Home</p>
         </div>

         <div className='flex items-center gap-3 pl-8 cursor-pointer'>
      <img className='w-7' src={assets.search_icon} alt="" />
      <p className='font-bold'>Search</p>
         </div>

      </div>
      <div className='bg-[#121212] h-[85%] rounded'>
<div className='p-4 flex items-center justify-between '>
<div className='flex items-center gap-3'>
 <img className='w-7' src={assets.stack_icon} alt="" />
  <p className='font-bold'>Your Library</p>
</div>
<div className='flex gap-3 items-center'>
<img src={assets.arrow_icon} className="w-5" />
<img src={assets.plus_icon} className="w-5" />
</div>
</div>

<div className='p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start'>
<h1>Create your first playlist</h1>
<p className='font-light'>It's easy we will help you</p>
<button className='px-4 py-1.5 bg-white rounded-full mt-4 text-black'>Create Playlist</button>
</div>
<div className='p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start'>
<h1>Let's Find Some Podcasts to follow</h1>
<p className='font-light'>We'll Keep you updated on new episodes</p>
<button className='px-4 py-1.5 bg-white rounded-full mt-4 text-black'>Browse Podcasts</button>
</div>

      </div>
        </div>
  )
}

export default Sidebar