import React, { createContext, useEffect, useRef, useState } from 'react'
import { songsData } from '../assets/assets';

export const playerContext = createContext();
const PlayerContextProvider = ({children}) => {
const audioRef = useRef();
const playBg = useRef();
const playBar = useRef();
 const[track, setTrack]=useState(songsData[0]);
 const [playStatus, setPlayStatus] = useState(false);
 const [time, setTime] = useState({currentTime:{
  minute:0, second:0
 }, totalTime:{
    minute:0, second:0
 }})


 const play = ()=>{
  audioRef.current.play();
  setPlayStatus(true)
 };

  const pause = ()=>{
  audioRef.current.pause();
  setPlayStatus(false);
 }

 const playSongId = async (id) =>{
   setTrack(songsData[id]);
  await audioRef.current.play();
  setPlayStatus(true);
 }

 const previous = async ()=>{
  if(track.id > 0){
    setTrack(track.id-1);
    await audioRef.current.play()
    setPlayStatus(true);
  }
 }

  const next = async ()=>{
  if(track.id < songsData.length-1){
    setTrack(track.id+1);
    await audioRef.current.play()
    setPlayStatus(true);
  }
 }

useEffect(()=>{
setTimeout(()=>{

  audioRef.current.ontimeupdate = ()=>{
      playBar.current.style.width = (Math.floor(audioRef.current.currentTime/audioRef.current.duration *100)) + "%";
     setTime({
    currentTime:{
      second: Math.floor(audioRef.current.currentTime % 60),
      minute: Math.floor(audioRef.current.currentTime / 60)
    },
     totalTime:{
      second: Math.floor(audioRef.current.duration % 60),
      minute: Math.floor(audioRef.current.duration / 60)
    }
  })
  }

},1000)
  
 
},[audioRef])

   const contextValue = {
  audioRef, playBar, playBg,track,setTrack,
   time, setTime, playStatus, setPlayStatus, play, 
   pause, playSongId,previous,next
   }

  return (
   <playerContext.Provider value={contextValue}>
    {children}
   </playerContext.Provider>
  )
}

export default PlayerContextProvider;