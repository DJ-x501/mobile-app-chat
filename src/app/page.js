import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
   <>
      <div className="w-screen h-screen bg-black flex flex-col  items-center justify-center">

        <div className="relative h-[65%] w-full">
          <Image src={'/welcome.jpg'} fill alt="hero" className="rounded-b-4xl"/>
        </div>
        <div className="h-[35%] w-full flex flex-col items-center py-4 px-6 gap-2">
            <p className="text-3xl text-primary font-bold">WhisperNet</p>
            <p className="text-base text-gray-400 font-normal text-center -mt-2">No logs of content are retained on servers beyond delivery.</p>
          <Link href={'/register'} className="w-full"> <Button className={`text-white w-full font-medium text-lg`} size="lg">Get Started</Button></Link> 
            <p className="text-xs text-center text-gray-600">By proceeding, you accept our Privacy Policy, Terms, and Cookie Policy.</p>
            <p className="text-white text-sm font-medium">Made by DJ X</p>
        </div>
      </div>
   </>
  );
}
