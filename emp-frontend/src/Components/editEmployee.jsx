import React, { useState, useEffect } from 'react'

import { useNavigate, useParams } from 'react-router-dom'
import EmployeeService from '../service/EmployeeService';

const EditEmployee = ( ) => {
  const navigate=useNavigate();
  const { id } = useParams();
  const [employee, setEmployee]= useState({
    id:"",
    name:"",
    phoneNo:"",
    email:"",
  });

  

  const handleChange=(e)=>{
    const value=e.target.value;
    setEmployee({...employee, [e.target.name]:value});
  }

useEffect(()=>{
    const fetchData=async()=>{
try{
    const response= await EmployeeService.getEmployeeData(id);
    setEmployee(response.data);
}
catch(error){
    console.log(error);
}
    }
    fetchData();
}, [id])
  const saveEmployee=(e)=>{
   e.preventDefault();
    EmployeeService.updateEmployee(employee,id)
    .then((response)=>{
    console.log(response);
    navigate("/");
    })
    .catch((error)=>{
      console.log(error);
    })
    
  }

  return (
    <div className=" max-w-md mx-auto w-full my-20 mx-40 rounded shadow bg-slate-800 py-2 px-2">

      <div className="text-white font-bold text-xl text-center whitespace-nowrap ">
      <h1>Update Employee</h1>
      </div>

      <div className="text-xl   flex flex-col gap-4">
      <input 
       type="text"
       name="name"
       value={employee.name}
       onChange={(e)=>handleChange(e)}
       placeholder="name"></input>

      <input
      type="number"
       name="phoneNo"
       value={employee.phoneNo}
       onChange={(e)=>handleChange(e)}
       placeholder='phone_No'></input>

      <input
      type="email"
       name="email"
       value={employee.email}
       onChange={(e)=>handleChange(e)}
       placeholder='Email'></input>
      </div>  

      <div className="text-xl font-bold  flex justify-center">
        <button  onClick={saveEmployee} className="bg-green-400  px-5">Update</button>
        
        <button  onClick={()=> navigate("/")}className="bg-red-400  px-5">Cancel</button>
      </div>
    </div>
  )
}

export default EditEmployee
