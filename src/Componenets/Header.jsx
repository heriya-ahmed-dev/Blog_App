import React from 'react'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import head_img from '../Images/header.webp';
import { Link } from 'react-router-dom';
const Header = () => {
  return (
    <div>
         <div className='p-2 px-5 bg-[#f5f5f5]'>
                <div className='flex justify-content-between mx-3'>
                    <div>
                         <p className='text-center text-[blue] text-[20px] font-semibold'>MinimalistBlog</p>
                    </div>
                    <div className='flex list-unstyled gap-[10px] mt-2 text-[15px] no-underline hover:text-blue-500 hover:underline list-none'>
                        <Link className='hover:text-[blue] hover:link-underline list-unstyled list-none' to='/'>Home</Link>
                        <Link className='no-underline hover:text-blue-500 hover:underline list-none' to='/post'>Create Post</Link>
                        <Link to='/bookmark'>Bookmarks</Link>
                    </div>
                    <div className='flex gap-[15px]'>
                        <SearchOutlinedIcon/>
                        <img src={head_img} className='w-[30px] h-[30px] rounded-full'/>
                    </div>
                </div>
                <h1 className='w-full bg-[black] h-[1px] my-2'></h1>
                
            </div>
    </div>
  )
}

export default Header