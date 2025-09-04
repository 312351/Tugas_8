'use client';
"use client";

import
import { useState } from "react";
import { useRouter } from "next/navigation";

const AuthKyou = () => {
  const [open, SetOpen] = useState<string | null>(null);
  const router = useRouter();

  const handleClick = () => {
    router.push("/Feature/AuthDashboard/Auth"); 
  };
    return(
        <header className="w-full min-h-[8vh] flex justify-center items-center shadow-lg px-10 py-5">
            <div className="w-full mx-auto bg-white flex justify-center items-center gap-x-5">
                    <div className="w-full h-[8vh] flex flex-row justify-center items-center gap-x-5">
                        <Image src="/Header/IconyaKyou.png" alt="" width={150} height={40}/>
                        <div className="flex flex-row w-full  h-[50px]">
                        <input type="text" 
                        placeholder="Khilaf apa hari ini" 
                        className="px-5 w-full rounded-[5px] shadow-lg border-[1px]"/>
                        <div className="w-[50px] h-full bg-[#FC4C02] flex justify-center items-center">
                            <FaSearch size={25}/>
                        </div>
                        </div>
                        <div className=" flex flex-row gap-x-5">
                            <a href="" className="w-full">
                                <Image src="/Header/cart.svg" alt="" width={30} height={40}/>
                            </a>


                            <a href="" className="w-full">
                                <Image src="/Header/history-orange.svg" alt="" width={30} height={40}/>
                            </a>


                            <a href="" className="w-full">
                                <Image src="/Header/wishlist_navbar.svg" alt="" width={30} height={40}/>
                            </a>
                        </div>
                        <div className="w-[1.5px] h-full bg-[#D9D9D9]"></div>
                        <span className=" flex flex-col gap-x-5">
                            
                            <Link href="/auth" rel="noopener noreferrer"
                            onClick={handleClick} className="flex flex-row gap-x-5 cursor-pointer">
                                <div className=" flex flex-col justify-center items-center">
                                    <Image src="/Header/face.png" alt="" width={50} height={15}/>
                                </div>
                                <p className="font-itim text-[#FC6322]">Hello</p>
                                <div className="w-[25px] flex flex-col justify-center items-center">
                                <Image src="/Header/triangle-down.png" alt="" width={15} height={5}/>
                                </div>
                            </Link>
                    
                        </span>
                    </div>
            </div>
        </header>
    )
}
export default AuthKyou;