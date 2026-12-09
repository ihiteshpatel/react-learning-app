import React from "react";
import { useState } from "react";
import "./Counter.css";

function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div className="counter">
            <h2>Counter demo</h2>
            <h2>Counter: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increase</button>
            <button onClick={() => setCount(count - 1)}>Decrease</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    )
}

export default Counter;