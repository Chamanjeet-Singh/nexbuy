import Image from 'next/image'
import React from 'react'
import logo from '../../../../public/assets/images/logo-black.png'
import Link from 'next/link'
import { WEBSITE_HOME, WEBSITE_LOGIN, WEBSITE_REGISTER } from '../../../routes/WebsiteRoute'

const Footer = () => {
  return (
    <footer className='bg-gray-50 border-t'>
      <div className='grid lg:grid-cols-5 md:grid-cols-1 grid-cols-1 gap-10 py-10 lg:px-32 px-4'>

      <div className='lg:col-span-1 md:col-span-2 col-span-1'>
        <Image
         src={logo}
          width={383}
          height={146}
          alt='logo'
          className='w-36 mb-2'/>
      <p className='text-gray-500 text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
        Assumenda voluptatem corporis nam adipisci temporibus officia amet voluptas.</p>
        
    </div>


    <div>
      <h4 className='text-xl font-bold uppercase mb-5'>Categories</h4>
      <ul>
        <li className='mb-2 text-gray-500'>
          <Link href="">T-shirt</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">Hoodies</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">Oversized</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">Full Sleeve</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">Polo</Link>
        </li>
      </ul>
    </div>


    <div>
      <h4 className='text-xl font-bold uppercase mb-5'>Useful Links</h4>
      <ul>
        <li className='mb-2 text-gray-500'>
          <Link href={WEBSITE_HOME}>Home</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">Shop</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">About</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href={WEBSITE_REGISTER}>Register</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href={WEBSITE_LOGIN}>Login</Link>
        </li>
        
      </ul>
    </div>


    <div>
      <h4 className='text-xl font-bold uppercase mb-5'>Help Center</h4>
      <ul>
        <li className='mb-2 text-gray-500'>
          <Link href="">Register</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">Login</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">My Account</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">Privacy Policy</Link>
        </li>
        <li className='mb-2 text-gray-500'>
          <Link href="">Terms & Conditions</Link>
        </li>
        
      </ul>
    </div>






    </div>
    </footer>
  )
}

export default Footer