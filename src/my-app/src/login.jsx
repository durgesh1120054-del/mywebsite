import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Log() {
    const [email, stateemail] = useState("");
    const [password, statepass] = useState("");
    const navigate = useNavigate();

    async function ok() {
        if (email && password) {
            try {
                const response = await fetch("http://localhost:3000/loguser", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                });

                const result = await response.json();

                if (result.log === "login successful") {
                    navigate("/project");
                } else {
                    alert("wrong email or password");
                }

            } catch (error) {
                console.error(error);
                alert("server error");
            }
        } else {
            alert("please fill all the columns");
        }
    }

    function list(e) {
        stateemail(e.target.value);
    }

    function list2(e) {
        statepass(e.target.value);
    }

    return (
        <section className="login">
            <h1>Login</h1>

            <div className="lis">
                <p>email:</p>
                <input value={email} onChange={list} />
            </div>

            <div className="lis2">
                <p>password:</p>
                <input value={password} onChange={list2} />
            </div>

            <button onClick={ok} className="btn5">Submit</button>
        </section>
    );
}