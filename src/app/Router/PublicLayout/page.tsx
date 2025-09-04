'use client'
import Image from "next/image";
import { FaSearch } from "react-icons/fa";
import { useState } from "react";
const Dashboard = () => {
    const [open,SetOpen] = useState<String|null>(null)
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


                            <a href="./" className="w-full">
                                <Image src="/Header/history-orange.svg" alt="" width={30} height={40}/>
                            </a>


                            <a href="" className="w-full">
                                <Image src="/Header/wishlist_navbar.svg" alt="" width={30} height={40}/>
                            </a>
                        </div>
                        <div className="w-[1.5px] h-full bg-[#D9D9D9]"></div>
                        <span className=" flex flex-col gap-x-5">
                            <div
                            onClick={() => SetOpen (open === 'User' ? null : 'User')} className="flex flex-row gap-x-5 cursor-pointer">
                                <div className=" flex flex-col justify-center items-center">
                                    <Image src="/Header/face.png" alt="" width={50} height={15}/>
                                </div>
                                <p className="font-itim text-[#FC6322]">Hello</p>
                                <div className="w-[25px] flex flex-col justify-center items-center">
                                <Image src="/Header/triangle-down.png" alt="" width={15} height={5}/>
                                </div>
                            </div>
                            { open === "User" && (
                            <div className="top-[10vh] right-[3vh] absolute w-[250px] min-h-[25vh] bg-white border-[1px] border-[#0000000c] shadow-2xl rounded-[5px]">
                                <div className="w-full h-full">
                                    <div className="px-5 py-3 flex gap-x-1 border-b-[1.5px] border-[#00000028]">
                                        <Image src="/Header/face.png" alt="" width={50} height={5}/>
                                        <div className="flex flex-col">
                                            <p className="text-[15px] font-semibold font-itim opacity-75 tracking-[1px]">a</p>
                                            <p className="text-[13px] font-itim opacity-75 tracking-[1px]">a</p>
                                            
                                        </div>
                                    </div> 
                                    <div className="min-[] px-5 py-3 flex flex-row gap-x-1 border-b-[1.5px] border-[#00000028] justify-between">
                                        <div className="flex flex-col">
                                        <p className="text-[8px] opacity-75">Friendship Points</p>
                                        <p className="text-[px] font-semibold font-itim opacity-75 tracking-[1px]">0 Points</p>
                                        </div>

                                        <a href="" className="border-[1px] text-[13px] rounded-md border-[#FC4C02] text-[#FC4C02] px-3 flex justify-center items-center">
                                            <button>FP Shop</button>
                                        </a>
                                    </div> 
                                    <div className="min-[] px-5 py-3 flex flex-row gap-x-1 border-b-[1.5px] border-[#00000028] justify-between">
                                        <div className="flex flex-col">
                                            <a href="">
                                        <span className=" flex flex-row justify-center items-center gap-x-2">
                                         <Image src="/Header/History.svg" alt="" width={25} height={40}/>
                                        <p className="text-[10px]">Order History</p>
                                        </span>
                                        </a>




                                    <div className="min-[] px-5 py-3 flex flex-row gap-x-1 border-[#00000028] justify-between">
                                        <div className="flex flex-col">
                                            <span className=" flex flex-row justify-center items-center gap-x-2">
                                            <Image src="Start.svg" alt="" width={25} height={40}/>
                                            <p className="text-[10px]">Order History</p>
                                            </span>
                                        </div>
                                    </div>


                                    <div className="min-[] px-5 py-3 flex flex-row gap-x-1 border-[#00000028] justify-between">
                                        <div className="flex flex-col">
                                            <span className=" flex flex-row justify-center items-center gap-x-2">
                                            <Image src="Start.svg" alt="" width={25} height={40}/>
                                            <p className="text-[10px]">Order History</p>
                                            </span>
                                        </div>
                                    </div>

                                    
                                    <div className="min-[] px-5 py-3 flex flex-row gap-x-1 border-[#00000028] justify-between">
                                        <div className="flex flex-col">
                                            <span className=" flex flex-row justify-center items-center gap-x-2">
                                            <Image src="Start.svg" alt="" width={25} height={40}/>
                                            <p className="text-[10px]">Order History</p>
                                            </span>
                                        </div>
                                    </div>
                        
                                    </div> 
                                </div>
                            </div>
                            </div>
                            )}
                        </span>
                    </div>
            </div>
        </header>
    )
}
export default Dashboard;