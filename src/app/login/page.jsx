"use client"

import React, { useState } from 'react'
import Navbar from '../component/Navbar'
import Link from 'next/link'

const LoginPage = () => {
  return (
    <div>
        <Navbar></Navbar>
        <div className='container mx-auto py-5'>
            <h1>Register Page</h1>
            <hr className='my-5'/>
            <form action="">
                <input className='block bg-gray-400 my-2 p-2 rounded-md' type="email" name="" id="" placeholder='Enter your email'/>
                <input className='block bg-gray-400 my-2 p-2 rounded-md' type="password" name="" id="" placeholder='Enter you name'/>
                <button type="submit" className='bg-green-500 p-2 rounded-md text-white'>Sige in</button>
            </form>
            <hr className='my-5'/>
            <p>Alrready have an accounts go to <Link className=' text-blue-500 hover:underline' href='/register'>Register</Link>Page</p>
        </div>
    </div>
  )
}

export default LoginPage