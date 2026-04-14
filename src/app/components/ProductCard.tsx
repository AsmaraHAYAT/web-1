import { Product } from "@/types/product"

export default function ProductCard({ product }: { product: Product }) {
 return (
  <div className="border rounded-lg p-4 shadow">
   <img
    src={product.image}
    className="h-48 w-full object-cover"
   />

   <h2 className="text-lg font-bold mt-3">
    {product.name}
   </h2>

   <p className="text-gray-600">
    ${product.price}
   </p>
  </div>
 )
}