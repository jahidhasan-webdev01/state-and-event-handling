import { useState } from "react"

export default function StateAndEventHandling() {
    const [count, setCount] = useState(0)

    const handleIncrease = () => {
        setCount(count + 1);
    }

    const handleDecrease = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    }

    const handleReset = () => {
        setCount(0);
    }
    return (
        <div className="section">
            <h2>Count: {count}</h2>
            <div className="buttons">
                <button onClick={handleIncrease}>INCREASE +1</button>
                <button onClick={handleDecrease}>DECREASE -1</button>
                <button onClick={handleReset}>RESET</button>
            </div>
        </div>
    )
}