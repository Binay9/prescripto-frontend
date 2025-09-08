import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'


const Footer = () => {

    const navigate = useNavigate();

      const year = () => {
       return new Date().getFullYear();
    }

  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        {/* ---------------------Left section------------------ */}
        <div >
            <img onClick={()=> navigate('/')} className='mb-5 w-40 cursor-pointer' src={assets.logo} />
            <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit quis omnis sint libero eaque nemo non molestiae! Nemo eligendi neque ratione iure necessitatibus quae, fugiat voluptates quo, temporibus nihil sed?
             provident saepe quasi laudantium.</p>

        </div>

        {/* ---------------------Middle section------------------ */}
        <div>
            <p className='text-xl font-medium mb-5' >COMPANY</p>

            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
            </ul>

        </div>

        {/* ---------------------Right section------------------ */}
        <div>
                <p className='text-xl font-medium mb-5'>
                    GET IN TOUCH
                </p>

                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+329 2343 23498</li>
                    <li>prescripto25@gmail.com</li>
                </ul>
        </div>
      </div>

    {/* -------------------Copyright text--------------------- */}
        <div>
            <hr className='text-gray-400' />
            <p className='py-5 text-sm text-center'>Copyright {year()} @ Prescripto - All Rights Reserved.</p>
        </div>
    </div>
  )
}

export default Footer
