import { useState } from "react"

function Input({ tasklist, setTaskList }) {

    const [input, setInput] = useState("")
    const handleAddTask = (e) => {
        e.preventDefault()
        setTaskList([...tasklist, input]);
        setInput("");
    }

    return (
        <>
            <form className="flex flex-row items-center gap-3">
                <input className="border rounded-lg text-lg px-2.5 py-1.5"
                    type="text"
                    placeholder="Add the task"
                    value={input}
                    onChange={(e) => setInput(e.target.value)} />
                <button className="bg-violet-400 text-white py-2 px-4 rounded-lg font-semibold hover:opacity-70"
                    onClick={handleAddTask}>Add</button>
            </form >

        </>)
}

export default Input;