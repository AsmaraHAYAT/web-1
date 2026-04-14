"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Login() {

 const router = useRouter()

 const [password,setPassword]=useState("")

 async function handleLogin(e:any){
  e.preventDefault()

  const res = await fetch("/api/admin-login",{
   method:"POST",
   body:JSON.stringify({password})
  })

  if(res.ok){
   router.push("/admin/dashboard")
  }
 }

 return(
  <div className="flex justify-center items-center h-screen">

   <form
    onSubmit={handleLogin}
    className="flex flex-col gap-4 border p-8"
   >

    <input
     type="password"
     placeholder="Admin Password"
     className="border p-2"
     onChange={(e)=>setPassword(e.target.value)}
    />

    <button className="bg-black text-white p-2">
     Login
    </button>

   </form>

  </div>
 )
}