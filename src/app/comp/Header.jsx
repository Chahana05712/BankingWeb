"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import axios from "axios";

function Header() {
    let [cat,setCat]=useState([])
    useEffect(()=>{
        axios.get('https://bankingkhabar.com/wp-json/wp/v2/categories')
  .then(res => {
    setCat(res.data);
  });

    },[])
  return (
    <>
      <header className='py-4'>
        <div className="container mx-auto flex justify-between items-center">
          <Link href='/'>
          <img className='w-[300px]' src='https://bankingkhabar.com/wp-content/uploads/2022/11/banking-logo.jpg'/>
          </Link>
          <Link  href='/'>
          <img className='w-[800px]' src="https://bankingkhabar.com/wp-content/uploads/2025/03/1000-by-100-new.gif"/>
         </Link>

      </div>
      </header>
      <nav className='bg-red-700 text-white '>
        <div className='container mx-auto'>
           <ul className='flex'>
            {cat.map(a=>(
                <li key={a.id} className='border border-[#f13e3e] p-2'><Link href={`/ Category/${a.id}`}>{a.name}</Link></li>
            ))}
           </ul>
        </div>
      </nav>
      <section className='py-2 border-b border-[#ccc]'>
        <div className="container flex justify-end">
            <div className='bg-red-600 text-white p-2'>
            Wednesday, Sep 19, 2025
            4:33:53 PM
            </div>
        </div>
      </section>
    </>
  )
}

export default Header
