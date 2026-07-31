import React,{useState} from "react";

function Profile({person, editData, deleteData}){

    const[like,setLike]=useState(0);
    const[follow,setFollow]=useState(false);

    function handleClick(){
        setLike(like+1);
        console.log(like);
    }

    function handleFollow(){
       setFollow(!follow);
    }

    return(
        <div className="profile-card">
      <h2>{person.name}</h2>
      <h4>{person.dept} </h4>
      <button onClick={handleClick}>❤️{like} </button>
       <button onClick={handleFollow}>{follow ?"Following":"Follow"}</button>
       <button onClick={() => editData(person)}>Edit</button>
       <button onClick={() => deleteData(person._id)}>Delete</button>
        </div>
      
    )
}

export default Profile;