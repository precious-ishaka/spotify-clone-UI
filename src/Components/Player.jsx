import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { playerContext } from '../Context/PlayerContext'
const Player = () => {

  const {playBg, playBar,play, playStatus,pause,track,time,previous,next} = useContext(playerContext);
  return (
<div className='h-[10%] bg-black flex justify-between items-center text-white px-4'>
<div className='hidden lg:flex items-center gap-4'>
<img src={track.image} alt="" className='w-12' />
<div>
    <p>{track.name}</p>
    <p>{track.desc}</p>
</div>
</div>
<div className='flex flex-col items-center gap-1 m-auto'>
<div className='flex gap-4'>
<img onClick={previous} src={assets.shuffle_icon} className='w-4 cursor-pointer' />
<img src={assets.prev_icon}  className='w-4 cursor-pointer' />
{playStatus?
<img onClick={pause} src={assets.pause_icon}  className= 'w-4 cursor-pointer'/>:
<img onClick={play} src={assets.play_icon}  className='w-4 cursor-pointer' />
}
<img onClick={next} src={assets.next_icon}  className='w-4 cursor-pointer' />
<img src={assets.loop_icon} className='w-4 cursor-pointer' />
</div>
<div className='flex items-center gap-5'>
<p>{time.currentTime.minute}:{time.currentTime.second}</p>
<div ref={playBg} className='w-[60vw] max-w-125 bg-gray-400 rounded-full cursor-pointer'>
<hr ref={playBar} className='h-1 border-none w-0 bg-green-800'/>
</div>
<p>{time.totalTime.minute}:{time.totalTime.second }</p>
</div>
</div>
<div className='hidden lg:flex items-center gap-2 opacity-75'>
<img src={assets.plays_icon} className='w-4' />
<img src={assets.mic_icon} className='w-4' />
<img src={assets.queue_icon} className='w-4' />
<img src={assets.speaker_icon} className='w-4' />
<img src={assets.volume_icon} className='w-4' />
<div className='w-20 bg-slate-50 h-1 rounded'>

</div>
<img src={assets.mini_player_icon} className='w-4' />
<img src={assets.zoom_icon} className='w-4' />
</div>
</div>
  )
}

export default Player