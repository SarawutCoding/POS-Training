import React from 'react'
import Link from 'next/link'

function Navbar() {
  return (
    <nav className='bg-[#333] text-white'>
        <div className="container mx-auto">
            <div className='flex justify-between items-center'>
                <div>
                    <Link href="/">NextAute</Link>
                </div>
                <ul className='flex'>
                    <li className='mx-3'><Link href="/login">Sign in</Link></li>
                    <li className='mx-3'><Link href="/register">Sign up</Link></li>
                </ul>
            </div>
        </div>
    </nav>
  )
}

export default Navbar