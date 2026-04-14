import { prisma } from "@/lib/prisma"
import fs from "fs"
import path from "path"
import { NextResponse } from "next/server"

export async function POST(req:Request){

 const {id} = await req.json()

 const product = await prisma.product.findUnique({
  where:{id}
 })

 if(product){

  const filePath = path.join(
   process.cwd(),
   "public",
   product.image
  )

  if(fs.existsSync(filePath)){
   fs.unlinkSync(filePath)
  }

  await prisma.product.delete({
   where:{id}
  })

 }

 return NextResponse.json({success:true})
}