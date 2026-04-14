import { prisma } from "@/lib/prisma"
import ProductCard from "./components/ProductCard"

export default async function Home() {

 const products = await prisma.product.findMany({
  orderBy:{createdAt:"desc"}
 })

 return (
  <main className="p-10 grid grid-cols-3 gap-6">

   {products.map((product :any)=>(
    <ProductCard
     key={product.id}
     product={product}
    />
   ))}

  </main>
 )
}