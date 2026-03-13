import { useState } from "react"

export default function StateAndConditionalRendering() {
    const [showText, setShowText] = useState(true);


    return (
        <div className="section">
            {
                showText && <h2>Hello, React Learners!</h2>
            }
            <div className="buttons">
                <button onClick={() => setShowText(true)}>show text</button>
                <button onClick={() => setShowText(false)}>hide text</button>
            </div>
        </div>
    )
}