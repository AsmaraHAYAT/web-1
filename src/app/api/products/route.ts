import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

export async function POST(req:Request){

 const formData = await req.formData()

 const name = formData.get("name") as string
 const price = Number(formData.get("price"))
 const image = formData.get("image") as File

 const bytes = await image.arrayBuffer()
 const buffer = Buffer.from(bytes)

 const uploadDir = path.join(process.cwd(),"public/uploads")

 if(!fs.existsSync(uploadDir)){
  fs.mkdirSync(uploadDir,{recursive:true})
 }

 const filePath = `/uploads/${image.name}`

 fs.writeFileSync(
  path.join(process.cwd(),"public",filePath),
  buffer
 )

 const product = await prisma.product.create({
  data:{
   name,
   price,
   image:filePath
  }
 })

 return NextResponse.json(product)
}