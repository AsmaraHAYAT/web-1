import Link from "next/link"

export default function Navbar() {
 return (
  <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">
   <h1 className="text-2xl font-bold">MyShop</h1>

   <div className="flex gap-6">
    <Link href="/">Home</Link>
    <Link href="/admin/login">Admin</Link>
   </div>
  </nav>
 )
}