import React from "react";
import { useState } from "react";
import "./Greeting.css";

function Greeting() {

    const [userName, setUserName] = useState('');

    function handleChange(event) {
        setUserName(event.target.value);
    }

    return (
        <div className="greeting">
            <h2>Greeting demo</h2>
            <input type="text" name="username" onChange={handleChange} value={userName} placeholder="Enter user name" />
            <button onClick={() => setUserName("")}>Clear</button>
            <h2>Hello {userName.trim() || 'Guest'}!</h2>
        </div>
    )
}

export default Greeting;