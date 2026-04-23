"use client"
import Image from "next/Image"
import { useRouter } from "next/navigation"

const page = () => {
  const navigation= useRouter();
  const handleClick=()=>{
      navigation.push("/About")
  }
  return (
    <>
    <h1>Bhalu</h1>
    <button onClick={handleClick} className='bg-blue-500 text-white px-4 py-2 rounded'>Go to about page</button>
    </>
  )
}

export default page
