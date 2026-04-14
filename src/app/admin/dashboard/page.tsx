"use client"

import { useState } from "react"

export default function Dashboard(){

 const [name,setName]=useState("")
 const [price,setPrice]=useState("")
 const [image,setImage]=useState<File>()

 async function addProduct(e:any){
  e.preventDefault()

  const formData = new FormData()

  formData.append("name",name)
  formData.append("price",price)
  formData.append("image",image!)

  await fetch("/api/products",{
   method:"POST",
   body:formData
  })

  alert("Product Added")
 }

 return(
  <div className="p-10">

   <h1 className="text-2xl mb-6">
    Admin Dashboard
   </h1>

   <form
    onSubmit={addProduct}
    className="flex flex-col gap-4 w-80"
   >

    <input
     placeholder="Name"
     className="border p-2"
     onChange={(e)=>setName(e.target.value)}
    />

    <input
     placeholder="Price"
     className="border p-2"
     onChange={(e)=>setPrice(e.target.value)}
    />

    <input
     type="file"
     onChange={(e)=>setImage(e.target.files?.[0])}
    />

    <button className="bg-black text-white p-2">
     Add Product
    </button>

   </form>

  </div>
 )
}