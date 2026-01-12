import React from 'react'
import axios from 'axios'
const emp_base_url="http://localhost:8080/employee"
class EmployeeService {
    saveEmployee(employee){
return axios.post(emp_base_url, employee);
    }
    updateEmployee(employee,id){
        return axios.put(emp_base_url +"/" + id , employee)
    }
    deleteEmployeeById(id){
        return axios.delete(emp_base_url +"/" + id)
    }
    getEmployees(){
        return axios.get(emp_base_url)
    }
    getEmployeeData(id){
        return axios.get(emp_base_url+"/"+id)
    }
  
}

export default new EmployeeService();
