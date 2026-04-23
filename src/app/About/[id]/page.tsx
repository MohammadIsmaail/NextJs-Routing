"use client"
import React from 'react'
import DYNAMICURL from '@/Components/DYNAMICURL.tsx';
import { useParams } from 'next/navigation';

const page = () => {
    const {id} = useParams();
  return (
    <>
    <h1>Dynaic URL Page ID: {id}</h1>
    <DYNAMICURL />
    </>
  )
}

export default page
