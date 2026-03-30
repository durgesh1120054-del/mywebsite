import App from "./App.jsx"
import {useState} from "react";
import Signin from './sign.jsx'
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";


export default function nav(props){
    const navigate = useNavigate();
    function click(){
    alert("you have followed the page")
}
   const[count,setcount]=useState(0)
   function set(){
   setcount(count + 1)
   }
   function handlefunc(){
    navigate("/signin")
   }
    return (
        <>
        <div className="Animation">
            <div className="blob"></div>
            <div className="blob"></div>
            <div className="anime"></div>
        </div>
        <header className="mainbar">
            <nav className="navbar">
                <Link to="/" className="in">Home</Link>
                <Link className="in">About</Link>
                <Link to="/project" className="in">projects</Link>
                <Link to="/login" className="log">Log in</Link>
            </nav> 
            <button className="navbtn" onClick={handlefunc}>Sign Up</button>
        </header>
        <section className="sec">
            <h1>Building Modern<br/> Cloud system <br/> Web Apps</h1>
            <button>HIRE ME</button>
        </section>
        <div className="card1">
            <h2>Frontend/UI/UX</h2> 
        </div>
        <div className="card2">
            <h3>Backend/Database</h3> 
        </div>
        <div className="card3">
            <h3>Devops</h3> 
        </div>
        <div className="card4">
            <h3>Cloud</h3> 
        </div>
       </>
    )
}