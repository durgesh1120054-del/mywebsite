import {Link} from "react-router-dom"
export default function Project(){
    return(
        <>
        <div className="head">
        <header >Projects</header>
        </div>
        <section className="sec3">
           <h1>project:web</h1> 
           <p>Description:This is a web project created by me it is used to locate location of multiple people and show them on the map  </p>
           <button className="btn4" onClick={()=>{window.open("https://location-tracking-app-27b0e.web.app/")}}  >click to open</button>
        </section>
        </>
    )
}