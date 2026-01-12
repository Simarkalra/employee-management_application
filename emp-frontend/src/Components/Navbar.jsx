import React from 'react'

const Navbar = () => {
  return (
    
        <div  className=" sticky top-0 bg-green-600 text-black p-6 flex justify-between  w-full  shadow-md ">
      <h1 className="font-bold text-xl">EM Service</h1>
      <div>
        <a className="hover:text-white px-2 transition duration-200" href="/">Home</a>
        <a className="hover:text-white px-2 transition duration-200" href="/">Profile</a>
        <a  className="hover:text-white px-2 transition duration-200" href="/">Logout</a>
      </div>
    </div> 
   
  )
}

export default Navbar
