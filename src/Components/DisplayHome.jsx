import React from 'react'
import Navbar from './Navbar'
import AlbumData from './AlbumData'
import { albumsData } from '../assets/assets'
import { songsData } from '../assets/assets'
import SongData from './SongData'

const DisplayHome = () => {
  return (
    <>
    <Navbar/>
    <div className='mb-4 '>
      <h1 className='my-5 font-bold text-2xl'>Featured Charts</h1>
      <div className='flex overflow-auto'>
 {albumsData.map((item, index)=>{
     return <AlbumData key={index} image={item.image} name={item.name} id={item.id}/>
    })}
      </div>
    </div>

        <div className='mb-4 '>
      <h1 className='my-5 font-bold text-2xl'>Today's biggest hit</h1>
      <div className='flex overflow-auto'>
 {songsData.map((item, index)=>{
     return <SongData key={index} image={item.image} name={item.name} id={item.id}/>
    })}
      </div>
    </div>
    </>
  )
}

export default DisplayHome