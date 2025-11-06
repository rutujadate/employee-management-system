import axios from "axios";
import "./AddProject.css"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
export default function AddProject() {
    const navigate = useNavigate();
    const [project, setProject] = useState({ heading: " ", subHeading: "" });

    function handleHeadingChange(event) {
        let user = { ...project };
        user["heading"] = event.target.value;
        setProject(user);

    }
    function handleSubHeadingChange(event) {
        let user = { ...project };
        user["subHeading"] = event.target.value;
        setProject(user);

    }
    function handleTosave() {
        console.log(project.heading, project.subHeading);
        if(project.heading===""||project.subHeading===""){
            alert("Please add Project Details")
        }
        else{
        axios.post("http://localhost:4200/projects/", project)
            .then((Response) => {
                console.log('response', Response);
                navigate("/projectlist");

            })
        }
    }
    function handleToCancel(){
        navigate(-1);
    }
   
    return (
        <div className="OuterBody">
            <div className="outerProjectBox">
                <div className="addProjectBox">
                    <div className="addProjectHeading">Add Projects</div>
                    <div className="inputHeading">Project Name:</div>
                    <div>
                        <input type="text"
                            placeholder="Enter Project Name"
                            value={project.heading}
                            
                            onChange={handleHeadingChange} className="addProjectInput" />

                    </div>
                    <div>
                        <div className="inputHeading">Project Name:</div>
                        <div>
                            <input type="text"
                                placeholder="Enter Project Related Content"
                                value={project.subHeading}
                                onChange={handleSubHeadingChange} className="addProjectInput" />
                        </div>
                    </div>
                    <div className="saveProject">
                        <button onClick={handleTosave} className="SaveProjectButton">Save</button>
                        <button  onClick={handleToCancel}className="cancelProject">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    );
}