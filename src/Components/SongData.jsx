import React, { useContext } from 'react'
import { playerContext } from '../Context/PlayerContext'

const SongData = ({image, name, desc, id}) => {
const {playSongId} = useContext(playerContext);
  return (
    <div onClick={()=>playSongId(id)} className='min-w-45 p-2 px-3 rounded cursor pointer hover:bg-[#ffffff26]'>
 <img src={image} className='rounded' />
 <p className='font-bold mt-2 mb-1'>{name}</p>
 <p  className='text-slate-200 text-sm'>{desc}</p>
    </div>
  )
}

export default SongData