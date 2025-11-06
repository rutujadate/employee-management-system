import { useEffect, useState } from "react";
import "./EmployeeList.css"
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function EmployeeList() {
    const navigate = useNavigate();
    const [userdata, setUserData] = useState([]);
    function handleToUpdate(id) {
        navigate('/' + id)


    }
    function getAllEmployeeData() {
        axios.get("http://localhost:4200/employeeDetails")
            .then((Response) => {
                console.log(Response.data)
                setUserData(Response.data)
            })
    }
    function handleToDelete(id) {
        axios.delete("http://localhost:4200/employeeDetails/" + id)
            .then((response) => {
                console.log(response);
                getAllEmployeeData();
            })
            .catch((error) => console.error("Delete error:", error));

    }
    useEffect(() => {
        getAllEmployeeData();

    }, [])

    return (
        <div className="OuterBody">
            <div>
                <caption>EMPLOYEE MANAGEMENT</caption>
                <table>
                    <tr>
                        <th>SrNo.</th>
                        <th>Employee Name</th>
                        <th>ID</th>
                        <th>Email</th>
                        <th>Employee Address</th>
                        <th>Action</th>
                    </tr>

                    {userdata.map((singleEmployee, index) => {
                        console.log(singleEmployee);

                        return <tr>

                            <td>{index + 1}</td>
                            <td>{singleEmployee.firstName + singleEmployee.middleName + singleEmployee.lastName}</td>
                            <td>{singleEmployee.id}</td>
                            <td>{singleEmployee.email}</td>
                            <td>{singleEmployee.streetAddress  +  singleEmployee.city  +  singleEmployee.state  +  singleEmployee.country  +  singleEmployee.pinCode}</td>
                            <td className="buttons">
                                <button onClick={() => handleToUpdate(singleEmployee.id)} className="updateButton">
                                    <i class="fa fa-pencil writingIcon" aria-hidden="true"></i> Update</button>
                                <button onClick={() => handleToDelete(singleEmployee.id)} className="deleteButton">
                                    <i class="fa fa-trash-o writingIcon" aria-hidden="true"></i> Delete</button></td>
                        </tr>
                    })}
                </table>
            </div>
        </div>
    );
}