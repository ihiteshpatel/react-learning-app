import React from "react";
import { useState } from "react";
import "./Greeting.css";

function Greeting() {

    const [userName, setUserName] = useState('');
    const [showMessage, setShowMessage] = useState(true);

    function handleChange(event) {
        setUserName(event.target.value);
    }

    return (
        <div className="greeting">
            <h2>Greeting demo</h2>
            <input type="text" name="username" onChange={handleChange} value={userName} placeholder="Enter user name" />
            <button onClick={() => setUserName("")}>Clear</button>
            <button onClick={() => setShowMessage(!showMessage)}>
                {showMessage ? 'Hide' : 'Show'} Greeting
            </button>
            {showMessage && <h2>Hello {userName.trim() || 'Guest'}!</h2>}
        </div>
    )
}

export default Greeting;