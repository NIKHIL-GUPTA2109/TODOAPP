import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [input, setInput] = useState("")
  const [todos,setTodos]=useState([]); //todos is an array of state, setTodos will add elements to the array and useState is initially empty array 
  function addtodo(){
    setTodos([...todos,input]);
    setInput("");
  }
  function deletetask(indexToDelete){
    setTodos(todos.filter((todo,index)=> index!== indexToDelete));
  }
  return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">

    <h1 className="text-4xl font-bold mb-4">
      ToDo App
    </h1>

    <h2 className="text-xl mb-6">
      Total Tasks: {todos.length}
    </h2>

    <div className="flex gap-3 mb-6">

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a task"
        className="border border-gray-300 rounded px-4 py-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        onClick={addtodo}
        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded"
      >
        Add
      </button>

    </div>

    <div className="w-full max-w-md">

      {
        todos.map((todo, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-white shadow-md rounded p-4 mb-3"
          >

            <h3 className="text-lg">
              {todo}
            </h3>

            <button
              onClick={() => deletetask(index)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>

          </div>
        ))
      }

    </div>

  </div>
)
}

export default App
