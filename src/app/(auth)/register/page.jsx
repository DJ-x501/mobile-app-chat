import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link';
import React from 'react'
import { GiCrownedSkull } from "react-icons/gi";

const page = () => {
  return (
    <div className='w-screen h-screen flex flex-col items-start px-6 py-8 gap-8 overflow-hidden'>
        <div className="flex items-center justify-center w-full relative w-">
            <GiCrownedSkull size={32}/>
        </div>
        <div className="flex flex-col">
            <p className='text-primary text-lg font-bold'>WhisperNet,</p>
            <p className='text-2xl font-semibold text-gray-100'>Welcome To Private Chatting.</p>
        </div>
        <div className="flex flex-col">
              <p className='text-gray-300 font-bold text-2xl'>Create New Account</p>
              <p className='text-gray-400 font-medium text-xs'>Fill the form and became anonymous.</p>
        </div>
        <div className="flex flex-col w-full gap-4">
            <div className="flex flex-col w-full">
                <label htmlFor="name" className='text-gray-300 font-normal text-base'>
                Username
            </label>
            <Input placeholder={"eg. jhon@123"} className={`w-full`} type={"text"}/>
            </div>
             <div className="flex flex-col w-full">
                <label htmlFor="name" className='text-gray-300 font-normal text-base'>
                Email Address
            </label>
            <Input placeholder={"eg. jhon@zohomail.in"} className={`w-full`} type={"email"}/>
            </div>
            <div className="flex flex-col w-full">
                <label htmlFor="name" className='text-gray-300 font-normal text-base'>
                Password
            </label>
            <Input placeholder={"eg. bhg@54hhu33"} className={`w-full`} type={"password"}/>
            <p className='text-xs italic text-right pr-2 font-normal text-gray-400'>choose a strong password</p>
            </div>
        </div>
            <div className="flex flex-col w-full">
                <Button size='lg' className={`w-full text-white text-lg`}>Register</Button>
                  <p className='flex items-center w-full text-center justify-center text-gray-300 text-sm'>Already have an account?
                      <Link href={"/login"}><Button variant='link'>Sign in</Button></Link>  
                  </p>
            </div>

      
    </div>
  )
}

export default page