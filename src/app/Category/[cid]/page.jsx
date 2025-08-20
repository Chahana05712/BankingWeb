"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import axios from "axios";
import Image from "next/image";
import { useParams } from 'next/navigation';


function page() {
    let{cid}=useParams()
    let [post,setPost]=useState([])
    useEffect(()=>{
        axios.get(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${cid}`)
  .then(res => {
    setPost(res.data);
  });
  
    },[cid])
  return (
    <section>
    <div className="container mx-auto">
      <h3 className='text-2xl fw-bold  py-2'></h3>
      <div className="flex gap-4 flex-wrap ">
      {post. map(a=>(
    <>
    <div className='w-[30%]'>
      <img className='h-[220px]  object-cover' src={a.featured_image_src}/>
    <h1  className='text-2xl text-red-500 font-bold py-4 '><Link href={`/details/${a.id}`}>{a.title.rendered}</Link> </h1>
    </div>
    </>
     ))}
      </div>
    </div>
  </section>
  )
}

export default page
