import React from 'react';
import { useState,useEffect } from 'react';
import KeyboardTabIcon from '@mui/icons-material/KeyboardTab';
import Footer from './Footer';
import Header from './Header';
import Innerhead from './Innerhead';
const Home = () => {
    const [posts , setPosts] = useState([])
    const [loading ,setLloading] = useState(true)

    useEffect(()=>{
        fetch('https://dummyjson.com/posts?limit=10')
        .then((res) => res.json())
        .then((data)=> setPosts(data.posts))
        // .then((err)=>console.log(err))
    },[])
    console.log(posts)
  return (
    <div>
        <Innerhead/>
   <div className='grid grid-cols-3 ps-[100px] py-5 mt-5 bg-[#f5f5f5] border-1 border-black mx-1 rounded-[10px]'>
    {posts.slice(0,6).map((items)=>{
        return(
            <div key={items.id} className='w-[300px] bg-[white] m-1 pt-3 px-2 rounded-[15px] border-black border-1'>
              <p className='text-[23px] place-items-center font-semibold line-clamp-2'>{items.title}</p>
              <p className='line-clamp-4 text-[16px] p-1'>{items.body}</p>
              <div className='flex justify-content-between '>
                <li className='list-unstyled text-[blue] m-2'>ReadMore <KeyboardTabIcon/></li>
                <p className='mt-2'>5 min read</p>
              </div>
            </div>
        )
    })}
   </div>
   </div>
  )
}

export default Home;