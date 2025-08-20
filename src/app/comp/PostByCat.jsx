"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import axios from "axios";
import Image from "next/image";


function PostByCat(props) {
    let [post,setPost]=useState([])
    useEffect(()=>{
        axios.get(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${props.id}`)
  .then(res => {
    setPost(res.data);
  });
  
    },[props.id])
  return (
    <>
      <section>
        <div className="container mx-auto">
          <h3 className='text-2xl fw-bold  py-2'> {props.title}</h3>
          <div className="flex gap-4 ">
          {post. slice(0,4). map(a=>(
        <>
        <div>
          <img className='h-[220px] object-cover' src={a.featured_image_src}/>
        <h1  className='text-2xl text-red-500 font-bold '>{a.title.rendered}</h1>
        </div>
        </>
         ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default PostByCat
