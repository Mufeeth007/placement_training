import React,{useState, useEffect} from "react";
import axios from "axios";
import Profile from "./Profile";

function Register(){

    const[name,setName]=useState("");
    const[dept,setDept]=useState("");
    const[people,setPeople]=useState([]);
    const[edit,setEdit]=useState(null);

    useEffect(() => {
        fetchPeople();
    }, []);

    async function fetchPeople() {
        try {
            const response = await axios.get("http://localhost:5000/register");
            setPeople(response.data);
        } catch (error) {
            console.error("Error fetching people:", error);
        }
    }

    async function handleSubmit(e){
        e.preventDefault();

        const person={
            name,
            dept
        };

        if(edit){
            await axios.put(`http://localhost:5000/register/${edit}`, person);
            setEdit(null);
        } else {
            await axios.post("http://localhost:5000/register", person);
        }

        await fetchPeople();
        setName("");
        setDept("");
    }

    function editData(person){
        setName(person.name);
        setDept(person.dept);
        setEdit(person._id);
    }

    async function deleteData(id){
       await axios.delete(`http://localhost:5000/register/${id}`);
       await fetchPeople();
    }

    return(
        <div>
            <form>
                <label htmlFor="name">Name</label>
                <input type="text" placeholder="EnterName" value={name} onChange={(e)=>setName(e.target.value)}/><br></br>

                <label htmlFor="dept">Dept</label>
                <input type="text" placeholder="EnterDept" value={dept} onChange={(e)=>setDept(e.target.value)}/><br></br>

                <button onClick={handleSubmit}>{edit ? "Update" : "Submit"}</button>

            </form>

            <div className="profile-container">
                {people.map((person) => (
                    <Profile key={person._id} person={person} editData={editData} deleteData={deleteData}/>
                ))}
            </div>
        </div>
    )
} 

export default Register;