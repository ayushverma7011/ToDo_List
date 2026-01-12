import { React, useState } from "react";

function Header({ onAdd }) {
    const [input, setInput]= useState([]);
    const handleSubmit= (e)=>{
        e.preventDefault();
        if(input.trim()){
            onAdd(input);
            setInput('');
        }
    }
  return(
    <header className="mb-6">
        <h1 className="text-2xl font bold text-center mb-4">My Tasks</h1>
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input onChange={(e)=> setInput(e.target.value)} placeholder="Enter your Task here" className="flex-1 border p-2 rounded" type="text" value={input} />
            <button type= "submit" className="bg-blue-600 text-white px-2 py-3 rounded">Submit</button>

        </form>
        
    </header>
  );
}

export default Header;