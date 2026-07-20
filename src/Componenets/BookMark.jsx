import React from 'react'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import img2 from '../Images/img2.jpeg';
import img3 from '../Images/img3.jpeg'
import img5 from '../Images/img5.jpeg'
import Footer from './Footer';
const BookMark = () => {
  return (
    <div className='bg-[#f5f5f5] my-5 py-5'>
    <div className='m-5 w-[1000px] m-auto bg-[#f5f5f5] rounded-[10px] border-1 border-black p-2' >
      <p><ArrowBackIcon/>Back to Home</p>
      <div className='flex justify-content-between'>
        <div className='flex justify-center gap-[10px]'>
             <p className='w-[100px] h-[40px] p-2 ps-4 text-[15px] rounded-[50px] bg-[#f5f5f5] border-1 border-black bg-[white]'>Design</p>
             <p className='w-[100px] h-[40px] p-2 ps-2 text-[15px] rounded-[50px] bg-[#f5f5f5] border-1 border-black bg-[white]'>Productivity</p>
        </div>
        <div className='flex justify-center gap-[10px] mt-1'>
          <BookmarkBorderOutlinedIcon/>
          <p>Bookmark</p>
        </div>

      </div>
      <div>
          <p className='text-[22px] font-semibold ps-3'>The Silent Are of Minimalist Digital Design</p>
        </div>
        <h2 className='text-center'>Commments <span>12</span></h2>
        <div className='w-[700px] m-auto bg-[whitesmoke] text-[black] rounded-[10px] p-2 my-2 border-black border-1'>
          <div className='flex hustify-content-start  gap-[10px] text-[23px]'>
            <p className='w-[40px] h-[40px] rounded-full border-1 border-black px-1 bg-[brown] text-[white]' >BK</p>
            <p>@ Ben Kraft</p>
          </div>
          <div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod nam autem veritatis! Omnis maxime quidem similique non. Atque minima natus nostrum eum facilis molestias quo ipsam ab, inventore minus! Sunt.</p>
          </div>
          
        </div>
        <div className='w-[700px] m-auto bg-[whitesmoke] text-[black] rounded-[10px] p-2 my-2 border-1 border-black'>
          <div className='flex hustify-content-start  gap-[10px] text-[23px]'>
            <p className='w-[40px] h-[40px] rounded-full border-1 border-black px-2 bg-[blue] text-[white]' >JD</p>
            <p>@ Jhondoe Design</p>
          </div>
          <div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod nam autem veritatis! Omnis maxime quidem similique non. Atque minima natus nostrum eum facilis molestias quo ipsam ab, inventore minus! Sunt.</p>
          </div>
          
        </div>
        <div className='w-[700px] m-auto bg-[whitesmoke] text-[black] rounded-[10px] p-2 border-1 border-black'>
          <div className='flex hustify-content-start  gap-[10px] text-[23px]'>
            <p className='w-[40px] h-[40px] rounded-full border-1 border-black px-1 bg-[pink] text-[white]' >Sm</p>
            <p>@ Sarah_m</p>
          </div>
          <div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod nam autem veritatis! Omnis maxime quidem similique non. Atque minima natus nostrum eum facilis molestias quo ipsam ab, inventore minus! Sunt.</p>
          </div>
          
        </div>
    </div>
    <div>
      <div className='place-items-center w-[800px] bg-[white] rounded-[10px] m-auto p-3 pt-[200px] my-5 h-[400px] border-1 border-black'>
        <div  className='flex jusyify-center rounded-[10px] m-3'>
          <BookmarkBorderOutlinedIcon className='w-[100px]'/>
        </div>
        <p className='text-[23px] font-semibold'>No Bookmarks Yet</p>
        <p>Save articles you want to read later by cliking bookmark icon on any post review</p>
        <div className='flex jusyify-center rounded-[10px]'>
          <button className='w-[150px] h-[40px] bg-[blue] text-[white] rounded-[10px]'>Browse Latest Posts</button>
        </div>
        
      </div>
    </div>
    <h3 className='ps-4'>Explore Trending</h3>
    <h1 className='w-full bg-[black] h-[1px] my-2'></h1>
    <div className='flex justify-center gap-[40px] m-3 p-3'>
    <div>
      <img src={img2} className='w-[300px] rounded-[5px] mb-3'/>
      <h5>The art of digital Minimizing</h5>
      <p className='w-[300px] rounded-[5px]'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Totam provident eos iusto. Vel nemo libero fugiat culpa officiis consequatur, nesciunt dolores quidem fugit, fuga voluptate. Cumque sunt saepe veniam earum.</p>
     
    </div>
     <div>
      <img src={img3} className='w-[300px] rounded-[5px]'/>
       <h5>The art of digital Minimizing</h5>
      <p className='w-[300px] rounded-[5px]'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Totam provident eos iusto. Vel nemo libero fugiat culpa officiis consequatur, nesciunt dolores quidem fugit, fuga voluptate. Cumque sunt saepe veniam earum.</p>
     
    </div>
     <div>
      <img src={img5} className='w-[300px] rounded-[5px]'/>
       <h5>The art of digital Minimizing</h5>
      <p className='w-[300px] rounded-[5px]'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Totam provident eos iusto. Vel nemo libero fugiat culpa officiis consequatur, nesciunt dolores quidem fugit, fuga voluptate. Cumque sunt saepe veniam earum.</p>
     
    </div>
    </div>
  
    </div>
  )
}

export default BookMark