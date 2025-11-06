import axios from "axios";
import { useEffect, useState } from "react"
import "./ProjectList.css";

export default function ProjectList() {
    const [project, setProject] = useState([]);
    const [search, setSearch] = useState();
    const [filteredList, setFilteredList] = useState([]);
    function handleSearchChange(event) {
        setSearch(event.target.value);

    }
    function handleToSearch() {
        console.log(project);
        const filteredList = project.filter((SingleProject) => {
            console.log('SingleProject:', SingleProject);
            if (SingleProject.heading === search) {
                return SingleProject;
            }

        });
        console.log('filteredList:', filteredList);
        setFilteredList(filteredList);

    }
    function getAllProject() {
        axios.get("http://localhost:4200/projects")
            .then((response) => {
                setProject(response.data);
                setFilteredList(response.data);

            })
            .catch((error) => {
                console.error("Error fetching :", error);
            });
    }

    useEffect(() => {
        getAllProject();
    }, [])

    return (
        <div className="ProjectOuterBody">

            <div className="projectBox">
                {/* <div className="searchSection"> */}
                    <input type="text" value={search} onChange={handleSearchChange} />
                    <button onClick={handleToSearch} className="search">Search</button>
                {/* </div> */}
                <div className="projectCards">
                    {filteredList.map((SingleProject) => {
                        return <div className="innerBox">
                            <div className="firstBox">
                                <div>{SingleProject.heading}</div>
                            </div>
                            <div className="secondBox">
                                <div>{SingleProject.subHeading}</div>
                            </div>
                        </div>
                    })}
                </div>

            </div>
        </div>
    );
}