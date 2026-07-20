import React from 'react'
import Replay10Icon from '@mui/icons-material/Replay10';
import PlaylistAddCheckOutlinedIcon from '@mui/icons-material/PlaylistAddCheckOutlined';
import CropOriginalIcon from '@mui/icons-material/CropOriginal';
const Post = () => {
  return (
    <div className='bg-[#f5f5f5] p-5'>
      <div className='px-5 mx-5'>
        <p><PlaylistAddCheckOutlinedIcon/> New Entry</p>
        <p className='text-[25px] font-semibold mb-0'>Write a New Post</p>
        <p>Clear your mind and let your words take center stage.No distraction , just your ideas</p>
      </div>
      <section className='w-[900px] m-auto bg-[white]'>
      <div>
        <div className='ps-[60px] pt-3 mb-0 text-[20px] font-semibold'>Title</div>
        <div className='flex jusify-center my-4'>
          <input className='w-[800px] m-auto bg-[#f5f5f5] h-[50px] rounded-[10px] border-1 border-black ps-2' placeholder='Give your Toughts and name here'/>
          </div>
        <div className='flex jusify-center'>
          <input  type="file" accept="image/*"   className='w-[800px] m-auto bg-[#f5f5f5] h-[200px] rounded-[10px] border-1 border-black border-dashed' placeholder='<CropOriginalIcon/>' />
        </div>
      </div>
      <div className='flex justify-content-between px-[30px] py-3'>
        <p>content</p>
        <p>0 Words</p>
      </div>
      <div>
      </div>
      </section>
        <h1 className='w-full bg-[black] h-[1px] my-2'></h1>
        <div className='flex justify-content-start gap-[15px] text-[20px] font-semibold'>
          <p>B</p>
          <p>I</p>
          <p><Replay10Icon/></p>
          <p>99</p>
        </div>
       
    </div>
  )
}

export default Post