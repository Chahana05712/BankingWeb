"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import axios from "axios";
import Image from "next/image";
import PostByCat from './comp/PostByCat';

export default function Home() {
  let [post,setPost]=useState([])
  useEffect(()=>{
      axios.get('https://bankingkhabar.com/wp-json/wp/v2/posts')
.then(res => {
  setPost(res.data);
});

  },[])
  return (
   <>
   <section className="py-3">
    <div className="container">
      <img className="w-full" src="https://bankingkhabar.com/wp-content/uploads/2024/09/1000-x-100.gif"/>
    </div>
   </section>
   

   {post. slice(0,1). map(a=>(
   <section className='py-4'>
    <div className="container mx-auto text-center">
        <h1  className='text-5xl text-red-500 font-bold '>{a.title.rendered}</h1>
        <img className='w-full' src={a.featured_image_src}/>
    </div>
   </section>
   ))}


   <section className='py-4'>
    <div className="container mx-auto">
      <img className='w-[600px] mx-auto' src="https://bankingkhabar.com/wp-content/uploads/2025/02/800-x-200-gif%20new.gif"/>
    </div>
   </section>


   {post. slice(1,5). map(a=>(
   <section className='my-5'>
      <div className="container">
        <div className='relative '>
          <img className='w-full h-[400px] object-cover'src={a.featured_image_src}/>
          <div className='absolute w-full h-full bg-[#0000005c] start-0 top-0 flex justify-center items-center'>
            <h1 className='text-5xl text-white'>{a.title.rendered} </h1>
          </div>
        </div>
      </div>
   </section>
    ))}

    <PostByCat id='2'  title='अन्तरवार्ता'/>
    <PostByCat id='71'  title='बैंकिङ सूचना'/>
   </>
  );
}
