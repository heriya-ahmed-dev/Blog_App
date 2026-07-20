import React from 'react'
import ReportGmailerrorredOutlinedIcon from '@mui/icons-material/ReportGmailerrorredOutlined';
const Innerhead = () => {
  return (
    <div>
        <div className='place-items-center w-[500px] bg-[#EBF1F4] m-auto rounded-[10px] mt-5 '>
                            <p className='text-[35px] text-[black] font-semibold'>WelCome to MinimalistBlog</p>
                            <p className='ms-[10px] text-center'>A space for toughtful narratives ,minimalist design, and the art of sharing stories that matters</p>
                        </div>
                        <div className='flex justify-content-between mt-5 mx-3'>
                            <div>
                                <h1 className='text-[25px]'>Latest Stories</h1>
                                <p>Discover the latest toughts and narratives from our community.</p>
                            </div>
                            <div className='w-[150px] h-[45px] bg-[blue] rounded-[10px] text-[15px] text-[white] text-center mt-4'>
                                <p className='place-items-center pt-2'> + Create New Post</p>
                            </div>
                        </div>
                        <div className='flex justify-content-between bg-[#FFA0A0] px-3 w-[1000px] m-auto rounded-[15px] '>
                            <div className='flex gap-[10px] pt-2'>
                                <ReportGmailerrorredOutlinedIcon/>
                                <div>
                                    <p className='mb-0'>Error Failed to Fetch</p>
                                    <p>We're having trouble connecting to the server.Please check your connection and try again. </p>
                                </div>
                            </div>
                            <div className='w-[70px] text-[15px] bg-[brown] text-[white] rounded-[10px] h-[30px] place-items-center mt-4 mr-2'>
                                <p className='pt-1'>Retry</p>
                            </div>
                        </div>
    </div>
  )
}

export default Innerhead