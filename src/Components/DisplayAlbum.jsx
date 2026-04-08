import React,{useContext} from 'react'
import Navbar from './Navbar'
import { useParams } from 'react-router-dom'
import { albumsData, assets, songsData } from '../assets/assets';
import { playerContext } from '../Context/PlayerContext';

const DisplayAlbum = () => {
    const {playSongId} = useContext(playerContext)
    const {id} = useParams();
    const albumData = albumsData[id]
  return (
    <>
    <Navbar/>
    <div className='mt-10 flex gap-8 flex-col md:flex-row md:items-end'> 
     <img src={albumData.image} className='w-48 rounded' />
     <div className='flex flex-col'>
      <p>Playlist</p>
      <h2 className='text-5xl font-bold mb-4 md:text-7xl'>{albumData.name}</h2>
      <h4>{albumData.desc}</h4>
      <p className='mt-1' >
   <img src={assets.spotify_logo} />
   <b>Spotify</b> .1,355,568 likes  <b>30 songs </b> about 2 hr 30 min</p>
     </div>
    </div>
    <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7'>
   <p><b className='mr-4'>#</b>Title</p>
   <p>Album</p>
    <p className='hidden sm:block'>Dated Added</p>
    <img src={assets.clock_icon} className='m-auto w-4'/>
    </div>
    <hr />
    {
      songsData.map((item, index)=>{
        return <div onClick={()=>playSongId(item.id)} className='grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 cursor-pointer items-center text-[#a7a7a7] hover:bg-[#ffffff2b]'>
      <p className='text-white'> 
        <b className='mr-4  text-[#a7a7a7'>{index+1}</b>
        <img src={item.image} className='inline w-10 mr-5' />
         {item.name}
      </p>
     <p className='text-[15px]'>{albumData.name}</p>
     <p className='text-[15px] hidden sm:block'>5 days Ago</p>
     <p className='text-center text-[15px] '>{item.duration}</p>
        </div>
      })
    }
    </>
  )
}

export default DisplayAlbum