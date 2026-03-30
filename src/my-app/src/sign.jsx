import {useState} from "react";
import {useNavigate} from "react-router-dom"
export default function Signin(){
    const navigate=useNavigate()
    const [name,statename]=useState("");
    const [email,stateemail]=useState("");
    const[password,statepass]=useState("");
    async function proj(){
        if(name && email && password){
            const response= await fetch("http://localhost:3000/user-info",{
            method:"POST",
            headers:{"Content-Type": "application/json"},
            body:JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        })
        const result= await response.json()
        if(result.message==="Signup successful"){
            navigate("/project")
        }else{
            alert(result.error)
        }
        }else{
            alert("please fill the form")
        }
    }
    function handlefunction(e){
        statename(e.target.value)
    }
    function emailed(e){
        stateemail(e.target.value)
    }
    function pass(e){
        statepass(e.target.value)
    }
    return (
        <>
             <section className="sec1">
                <h1>Sign Up</h1>
                <p className="info">Name:</p>
                
                <input value={name} onChange={handlefunction} className="form"/>
                <p className="info">Email:</p>
                <input value={email} onChange={emailed} className="form" />
                <p className="info">password:</p>
                <input value={password} onChange={pass} className="form" />
                <button className="click" onClick={proj}>Submit</button>
             </section>
        </>
    )
}
