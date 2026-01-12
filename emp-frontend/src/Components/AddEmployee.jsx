import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../service/EmployeeService";

const AddEmployee = () => {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    phoneNo: "",
    email: "",
  });

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const reset = () => {
    setEmployee({
      name: "",
      phoneNo: "",
      email: "",
    });
  };

  const saveEmployee = (e) => {
    e.preventDefault(); // NOW it makes sense
    EmployeeService.saveEmployee(employee)
      .then(() => {
        alert("Employee saved successfully");
        navigate("/");
      })
      .catch((error) => {
        console.error(error);
        alert("Save failed");
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-start pt-20">
      <form
        onSubmit={saveEmployee}
        className="w-full max-w-md bg-slate-800 p-6 rounded shadow"
      >
        <h1 className="text-white text-xl font-bold text-center mb-4">
          Add New Employee
        </h1>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            placeholder="Name"
            className="p-2 rounded"
            required
          />

          <input
            type="text"   // ❗ NOT number
            name="phoneNo"
            value={employee.phoneNo}
            onChange={handleChange}
            placeholder="Phone No"
            className="p-2 rounded"
            required
          />

          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            placeholder="Email"
            className="p-2 rounded"
            required
          />
        </div>

        <div className="flex justify-center gap-4 mt-6">
          <button type="submit" className="bg-green-500 px-5 py-2 rounded">
            Save
          </button>
          <button
            type="button"
            onClick={reset}
            className="bg-blue-500 px-5 py-2 rounded"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-red-500 px-5 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEmployee;
