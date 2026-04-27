"use client"
import Link from 'next/link'
import {useRouter, useSearchParams } from "next/navigation"
import React from 'react'
import { usePathname } from 'next/navigation'



const ABOUT = () => {  
    const navigation= useRouter();
    const path = usePathname();
    const query = useSearchParams();
    const handleClick=()=>{
        navigation.push("/")
    }
    console.log(path,"########################");
    console.log(query.get("name"),query.get("age"),"########################");
  return (
    <div>
      This is the ABOUT page. Captial Wala hai
        <button onClick={handleClick} className='bg-blue-500 text-white px-4 py-2 rounded'>Go to Home</button>
      <Link href="/about">Go to about page</Link>
        <h1>Current Path: {path}</h1>
        <h1>Name: {query.get("name")}</h1>
        <h1>Age: {query.get("age")}</h1>
    </div>
  )
}

export default ABOUT
