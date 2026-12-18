import { useState } from "react";
import "./UserList.css";

const initialUsers = [
    { id: 1, name: "Hitesh", active: true },
    { id: 2, name: "Amit", active: false },
    { id: 3, name: "Priya", active: true },
    { id: 4, name: "Rahul", active: false },
];

const filters = ["all", "active", "inactive"];

function UserList() {

    const [users, setUsers] = useState(initialUsers);
    const [filter, setFilter] = useState("all");
    const [newName, setNewName] = useState("");

    function removeUser(idToRemove) {
        setUsers(users.filter((user) => user.id !== idToRemove));
    }

    function toggleUser(idToToggle) {
        setUsers(users.map((user) =>
            user.id === idToToggle ? { ...user, active: !user.active } : user
        ));
    }

    function addUser() {
        const name = newName.trim();
        if (name === "") return;

        const newUser = { id: Date.now(), name: name, active: true };
        setUsers((prev) => [...prev, newUser]);
        setNewName("");
    }

    const visibleUsers = users.filter((user) => {
        if (filter === "active") return user.active;
        if (filter === "inactive") return !user.active;
        return true; // "all"
    });

    return (
        <div className="user-list-container">
            <h2>User List</h2>
            <div className="add-user">
                <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Enter user name"
                />
                <button className="add-btn" onClick={addUser} disabled={newName.trim() === ""}>
                    Add user
                </button>
            </div>
            <div className="filter-buttons">
                {filters.map((name) => (
                    <button
                        key={name}
                        className={filter === name ? "filter-btn selected" : "filter-btn"}
                        onClick={() => setFilter(name)}
                    >
                        {name.charAt(0).toUpperCase() + name.slice(1)}
                    </button>
                ))}
            </div>
            {visibleUsers.length === 0 ? (
                <p className="empty-message">{filter === "all" ? "No users to show." : `No ${filter} users.`}</p>
            ) : (
                <ul className="user-list">
                    {visibleUsers.map((user) => (
                        <li key={user.id} className={`user-item ${user.active ? 'active' : 'inactive'}`}>
                            <span className="user-name">{user.name}</span>
                            <div className="user-actions">
                                <span className="user-badge" onClick={() => toggleUser(user.id)} title="Click to change status">{user.active ? 'Active' : 'Inactive'}</span>
                                <button className="remove-btn" onClick={() => removeUser(user.id)}>Remove</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );

}

export default UserList;