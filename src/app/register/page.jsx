"use client"

import React, { useState } from 'react'
import Navbar from '../component/Navbar'
import Link from 'next/link'

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmpassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password != confirmpassword) {
      setError("Password do not matchi!!");
      return
    }

    if (!name || !email || !password) {
      setError("Pleale complete all input!!");
      return
    }

    try {
      const res = await fetch('http://localhost:3000/api/register', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name, email, password
        })
      })
      if (res.ok) {
        const fore = e.target;
        setError("");
        fore.reset();
      }else{
        console.log("use fales");
        
      }
    } catch (error) {
      console.log("erroe register");
    }
  }
  return (
    <div>
        <Navbar></Navbar>
        <div className='container mx-auto py-5'>
            <h1>Register Page</h1>
            <hr className='my-5'/>
            <form onSubmit={handleSubmit}>
                {error && (
                  <div className=' bg-red-500 w-fit text-white py-2 px-3 rounded-b-md mt-2'>
                    {error}
                  </div>
                )}
                <input onChange={(e) => setName(e.target.value)} className='block bg-gray-400 my-2 p-2 rounded-md' type="text" placeholder='Enter your name'/>
                <input onChange={(e) => setEmail(e.target.value)} className='block bg-gray-400 my-2 p-2 rounded-md' type="email"  placeholder='Enter your email'/>
                <input onChange={(e) => setPassword(e.target.value)} className='block bg-gray-400 my-2 p-2 rounded-md' type="password"  placeholder='Enter you name'/>
                <input onChange={(e) => setConfirmpassword(e.target.value)} className='block bg-gray-400 my-2 p-2 rounded-md' type="password"  placeholder='Enter you name'/>
                <button type="submit" className='bg-green-500 p-2 rounded-md text-white'>Sige in</button>
            </form>
            <hr className='my-5'/>
            <p>Alrready have an accounts go to <Link className=' text-blue-500 hover:underline' href='/login'>Login</Link>Page</p>
        </div>
    </div>
  )
}

export default RegisterPage