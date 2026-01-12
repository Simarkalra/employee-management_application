import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import AddEmployee from './Components/AddEmployee'
import EmployeeList from './Components/EmployeeList'
import EditEmployee from './Components/editEmployee'

import Navbar from './Components/Navbar'

function App() {
 

  return (
    < >
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route index element={<EmployeeList/>}/>
     <Route path="/" element={<EmployeeList/>}/> 
     <Route path='/addEmployee' element={<AddEmployee/>}/>
     <Route path='/updateEmployee/:id' element={<EditEmployee/>}/>
      
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
