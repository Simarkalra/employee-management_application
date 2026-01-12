import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import EmployeeService from '../service/EmployeeService';
const EmployeeList = () => {

    const [employees,setEmployees] =useState([]);
  const editEmployee=(e,id)=>{
    e.preventDefault();
    navigate(`/updateEmployee/${id}`);
  }

  

    useEffect(()=>{
        const fetchData=async()=>{
            try{
                const response= await EmployeeService.getEmployees();
                setEmployees(response.data);
            }
            catch(error){
                console.log(error);
            }
        };
        fetchData();
    },[]);
    
const deleteEmployee = async (e, id) => {
  e.preventDefault();
  try {
    await EmployeeService.deleteEmployeeById(id);
    setEmployees(prev => prev.filter(emp => emp.id !== id));
    console.log("Deleted successfully");
  } catch (err) {
    console.log(err);
   
  }
};

    const navigate= useNavigate();
  return (
    <div className=" bg-gray-300 w-full max-w-2xl mx-auto mt-7">

        <div className="flex justify-end px-4">
<button  onClick ={()=> navigate("/addEmployee")}className="  bg-green-600 hover:bg-blue-700 transition duration-200 my-4 font-semibold center px-2 py-2 rounded"> Add Employee</button>
 </div>

 <div>
 <table className=" w-full overflow-x-auto border border-gray-300 border-collapse" >
        <tr className="bg-slate-600 ">
            <th className="tracking-wide uppercase border border-gray-300">Name</th>
            <th className="tracking-wide  uppercase border border-gray-300">Phone_No</th>
            <th className="tracking-wide  uppercase border border-gray-300">Email_id</th>
            <th className="tracking-wide  uppercase border border-gray-300">Actions</th>
        </tr>
       
        <tbody>
            {employees.map((employee)=>(
        <tr  key={employee.id}  className="bg-white-200 hover:bg-slate-400 hover:text-black">
            
            <td className="px-4 py-2 text-left whitespace-nowrap border border-gray-300">{employee.name}</td>
            <td  className="px-4 py-2 text-left whitespace-nowrap border border-gray-300">{employee.phoneNo}</td>
            <td className="px-4 py-2 text-left whitespace-nowrap hover:underline hover:text-blue-800 border border-gray-300" >{employee.email}</td>
            <td className="px-4 py-2 text-left whitespace-nowrap px-4 py-2 space-x-2 border border-gray-300">
            <button type="button" onClick={(e)=>editEmployee(e,employee.id)} className="hover:underline">Edit</button>
            <button
  type="button"
  onClick={(e) => deleteEmployee(e, employee.id)}
  className="hover:underline text-red-600"
>
  Delete
</button>

            </td>
        </tr>
        ))}
        </tbody>
    </table>
    </div>

    </div>
  )
}

export default EmployeeList
