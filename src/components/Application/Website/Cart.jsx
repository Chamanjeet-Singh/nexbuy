import React from 'react'
import { IoCartOutline } from "react-icons/io5";

const Cart = () => {
  return (
    <button type='button'>
        <IoCartOutline className='text-gray-500 hover:text-primary cursor-pointer'
        size={25}/>
    </button>
  )
}

export default Cart