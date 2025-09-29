import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-md fixed w-full top-0 z-50">
   <div className="flex items-center">
  <img 
    src="https://img.icons8.com/color/96/000000/graduation-cap.png" 
    alt="IELTSPro Logo" 
    className="h-10 w-10"
  />
  <span className="ml-2 text-2xl font-bold text-blue-600">IELTSPro</span>
</div>


      <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <li className="hover:text-blue-600 cursor-pointer">Courses</li>
        <li className="hover:text-blue-600 cursor-pointer">About</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>

      <button
        className="md:hidden text-3xl text-blue-600"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <ul className="absolute top-20 left-0 w-full bg-white shadow-md flex flex-col items-center gap-6 py-6 md:hidden">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">Courses</li>
          <li className="hover:text-blue-600 cursor-pointer">About</li>
          <li className="hover:text-blue-600 cursor-pointer">Contact</li>
        </ul>
      )}
    </nav>
  )
}
