import { useEffect, useState } from "react";
import "./Register.css"
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
export default function Register() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [userdata, setUserData] = useState({
        firstName: "", middleName: "", lastName: "", selectFeild: "",
        birthDate: "", email: "", phoneNumber: "", streetAddress: "", city: "", state: "", country: "", pinCode: ""
    })

    function handleFirstNameChange(event) {
        let user = { ...userdata };
        user["firstName"] = event.target.value
        setUserData(user)


    }
    function handleMiddleNameChange(event) {
        let user = { ...userdata };
        user["middleName"] = event.target.value
        setUserData(user)


    }
    function handleLastNameChange(event) {
        let user = { ...userdata };
        user["lastName"] = event.target.value
        setUserData(user)
    }
    function handleSelectFeildChange(event) {

        let user = { ...userdata };
        user["selectFeild"] = event.target.value
        setUserData(user)
    }

    function handleBirthDate(event) {
        let user = { ...userdata };
        user["birthDate"] = event.target.value
        setUserData(user)
    }

    function handleEmailChange(event) {
        let user = { ...userdata };
        user["email"] = event.target.value
        setUserData(user)
    }

    function handlePhoneNumberChange(event) {
        let user = { ...userdata };
        user["phoneNumber"] = event.target.value
        setUserData(user)

    }
    function handleStreetAddressChange(event) {
        let user = { ...userdata };
        user["streetAddress"] = event.target.value
        setUserData(user)
    }
    function handleCityChange(event) {
        let user = { ...userdata };
        user["city"] = event.target.value
        setUserData(user)
    }

    function handleStateChange(event) {
        let user = { ...userdata };
        user["state"] = event.target.value
        setUserData(user)
    }
    function handleCountryChange(event) {
        let user = { ...userdata };
        user["country"] = event.target.value
        setUserData(user)
    }
    function handlePinCodeChange(event) {
        let user = { ...userdata };
        user["pinCode"] = event.target.value
        setUserData(user)
    }

    function handleToRegister() {
        // console.log(userdata.firstName, userdata.middleName, userdata.lastName, userdata.selectFeild,
        //     userdata.birthDate, userdata.email, userdata.phoneNumber, userdata.streetAddress, userdata.city,
        //     userdata.state, userdata.country, userdata.pinCode);


        if (userdata.firstName === "" || userdata.middleName === "" || userdata.lastName === "" ||
            userdata.selectFeild === "" || userdata.birthDate === "" || userdata.email === "" ||
            userdata.phoneNumber === "" || userdata.streetAddress === "" || userdata.city === "" ||
            userdata.state === "" || userdata.country === "" || userdata.pinCode === "") {

            console.log(userdata);
            alert("Please Enter Information");
        }
        else if (id) {
            axios.put("http://localhost:4200/employeeDetails/" + id, userdata)
                .then((Response) => {
                    console.log(Response.data);
                    navigate("/employeelist")

                })
        }
        else {
            axios.post("http://localhost:4200/employeeDetails/", userdata)
                .then((Response) => {
                    console.log('Response', Response);
                    alert("Your Registration Successfully Done......Thank You")
                    navigate("/employeelist")
                })
        }
    }

    useEffect(() => {
        console.log(id);
        if (id) {
            axios.get("http://localhost:4200/employeeDetails/" + id)

                .then(response => {
                    setUserData(response.data);
                })

                .catch(error => console.error("Error fetching :", error));
        }
    }, [id]);


    return (
        <div className="outerBody">
            <div className="registerBox">
                <div className="heading">Employee Registration Form</div>
                {/* Personal Information */}
                <div className="registerContent">
                    <div className="mainHeading">PERSONAL INFORMATION</div>
                    <div className="registerblock">
                        <div>
                            <div className="inputFeildHeading">Full Name</div>
                            <div className="nameInputFeild">
                                <input type="text" value={userdata.firstName} onChange={handleFirstNameChange} placeholder="First Name" className="firstName" />
                                <input type="text" value={userdata.middleName} onChange={handleMiddleNameChange} placeholder="Middle Name" className="middleName" />
                                <input type="text" value={userdata.lastName} onChange={handleLastNameChange} placeholder="Last Name" className="lastName" />
                            </div>
                        </div>
                    </div>

                    <div className="registerblock">
                        <div>

                            <div className="inputFeildHeading">Marital Status</div>
                            <div>
                                <select value={userdata.selectFeild} onChange={handleSelectFeildChange} className="selectFeild">
                                    <option></option>
                                    <option>Single  </option>
                                    <option>Married</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <div className="inputFeildHeading">Date Of Birth</div>
                            <input type="Date" value={userdata.birthDate} onChange={handleBirthDate} className="date" />
                        </div>
                    </div>
                </div>
                {/* Contact Information */}
                <div className="registerContent">
                    <div className="mainHeading">CONTACT INFORMATION</div>
                    <div className="registerblock">
                        <div>

                            <div className="inputFeildHeading">E-mail</div>
                            <div>
                                <input type="text" value={userdata.email} onChange={handleEmailChange} placeholder="Email" className="email" /></div>

                        </div>
                        <div>
                            <div className="inputFeildHeading">Mobile Number</div>
                            <input type="number" value={userdata.phoneNumber} onChange={handlePhoneNumberChange} placeholder="Enter Number" className="pHNumber" />
                        </div>
                    </div>
                </div>
                <div className="registerContent">
                    <div className="mainHeading">ADDRESS</div>

                    <div className="inputFeildHeading">Home Address</div>
                    <div>
                        <input type="text" value={userdata.streetAddress} onChange={handleStreetAddressChange} placeholder="Street Address" className="streetAddress" /></div>
                    <div className="cityAddress">
                        <input type="text" value={userdata.city} onChange={handleCityChange} placeholder="City" className="city" />
                        <input type="text" value={userdata.state} onChange={handleStateChange} placeholder="State/Province" className="state" />
                    </div>
                    <div className="cityAddress">
                        <input type="text" value={userdata.country} onChange={handleCountryChange} placeholder="Country" className="country" />
                        <input type="text" value={userdata.pinCode} onChange={handlePinCodeChange} placeholder="Pin Code" className="pincode" />
                    </div>
                </div>


                <div>
                    <button onClick={handleToRegister} className="registerButton">Register Me</button>
                </div>
            </div>
        </div>

    );
}