
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Register from '../EmployeeRegister/Register';
import './App.css';
import EmployeeList from '../EmployeeList/EmployeeList';
import AddProject from '../AddEmployeeProject/AddProject';
import ProjectList from '../ProjectList/ProjectList';
import Header from '../Header/Header';

function App() {
  return (
    <Router>
        {/* <Header/> */}
      <Routes>
        <Route path='/:id?' element={<Register/>} />
        <Route path='employeeList' element={<EmployeeList/>}/>
        <Route path='addproject'  element={<AddProject/>}/>
        <Route path='projectlist' element={<ProjectList/>}/>
      </Routes>
    </Router>
  // <Register/>
  );
}

export default App;
