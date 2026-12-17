import { useState } from "react";
import "./UserStatus.css";

function UserStatus() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState("");

    if (!isLoggedIn) {
        return (
            <div className="user-status">
                <h2>Please log in</h2>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                />
                <button
                    className="login-btn"
                    onClick={() => setIsLoggedIn(true)}
                    disabled={userName.trim() === ""}
                >
                    Login
                </button>
            </div>
        )
    }
    return (
        <div className="user-status">
            <h2>Welcome, {userName}!</h2>
            <p>You are logged in.</p>
            <button
                className="logout-btn"
                onClick={() => {
                    setIsLoggedIn(false);
                    setUserName("");
                }}
            >
                Logout
            </button>
        </div>
    );
}

export default UserStatus;