'use client';
import Image from "next/image";
import { useState } from "react";
const Register1 = () => {
     const [form,setForm] = useState({
        fullname: "",
        name: "",
        Password : "",

    });
    const handleChane = (e: React.ChangeEvent<HTMLInputElement>) =>{
        setForm({... form, [e.target.name]: e.target.value});
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!form.name || form.Password){
            alert('isi ya')
        
        return;
    }
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    console.log(data);
  };
    return (
         <section className="w-full min-h-[100vh] bg-[#f5f5f5] flex">
                    <div className=" w-[500px] m-auto">
                        <div className="w-full min-h-[500px] flex flex-col py-5">
                            <div className="flex flex-col py-5 items-center">
                            <Image src="/kyou.png" alt="" width="75" height="50"/>
                            <p className="text-black text-[25px] opacity-50">Explore  your Hobby with Kyou!</p>
                            </div>
                            <form onSubmit={handleSubmit}  className=" w-full h-[500px] bg-white rounded-[5px] shadow-xl p-8 text-[#666666] flex flex-col gap-y-5">
                                <a href="" className="w-full text-white flex flex-col justify-center items-center bg-[#4773cd] py-3 rounded-[5px] font-comic font-extrabold tracking-tight text-[20px]"> <button>Sign In With Facebook</button></a>

                                <span className=" flex flex-row justify-center items-center gap-x-3"><hr className="w-full border-[1px] border-black opacity-50"/> <p>Or</p>  <hr className="w-full border-[1px] border-black opacity-50"/></span>
                                <span>
                                    <label htmlFor="UserName">Username</label>
                                    <input type="text" onChange={handleChane}  className="rounded-[5px] w-full border-[2px] py-3 px-5"/>
                                </span>
                                <span>
                                    <label htmlFor="UserName">Username</label>
                                    <input type="text" className="rounded-[5px] w-full border-[2px] py-3 px-5"/>
                                </span>
        
                                
                                <div className="w-full flex flex-row justify-end">
                                    <a href="" className="text-[#FC6322]"><p>Forgot Your Password?</p></a>
                                </div>
                                <div className="w-full flex flex-col gap-y-3 text-black justify-center items-center">
                                    <div className="w-full text-white flex flex-col justify-center items-center bg-[#FC6322] py-3 rounded-[5px] font-comic font-extrabold tracking-tight text-[20px]"> 
                                        <button type="submit">Sign In</button></div>
                                
                                        <p>Or sign in with the following methods</p>
        
        
                                        <a href="" className="text-[#FC6322] hover:underline"><p>Don't Have an Account? Click here!</p></a>
                                </div>
                            </form>
                        </div>
                    </div>
                </section>
    );
}
export default Register1;