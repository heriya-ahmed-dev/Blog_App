import React from 'react'

const Footer = () => {
  return (
    <div className='flex justify-content-between p-5'>
        <div>
            <p className='text-[blue] text-[20px] font-semibold mb-0'>MinimalistBolg</p>
            <p className='mt-0'>@ 2024 Minimalistblog. All right reserved.</p>
        </div>
        <div className='flex justify-center gap-[10px] pr-5 mt-2'>
            <p>privacy Policy</p>
            <p>Terms of Service</p>
            <p>Contact</p>
        </div>
    </div>
  )
}

export default Footer