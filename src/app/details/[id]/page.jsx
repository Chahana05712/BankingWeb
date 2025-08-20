"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import axios from "axios";
import Image from "next/image";
import { useParams } from 'next/navigation';

function page() {
    let{id}=useParams()
    let [post,setPost]=useState([])
    useEffect(()=>{
        axios.get(`https://bankingkhabar.com/wp-json/wp/v2/posts/${id}`)
  .then(res => {
    setPost(res.data);
  });
  
    },[id])
  return (
    <div>
      <h2>{a.title.rendered}</h2>
    </div>
  )
}

export default page
