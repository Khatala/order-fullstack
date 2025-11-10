import React, {useState} from "react";

const UserForm = ({onAdd})=>{
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    const handleSubmit = (e)=>{
        e.preventDefault();
        name && email || alert("Please fill in all fields");
        onAdd({name,email});
        setName("");
        setEmail("");

    };


return(
    <form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e)=> setName(e.target.value)}
        />
        <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
        />

        <button type="submit">Add</button>
    </form>
)


}
export default UserForm;