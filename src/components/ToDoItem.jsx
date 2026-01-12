import { React, useState } from "react";

function ToDoItem({todo, onToggle, onDelete, onEdit}){
    const [isEditing, setIsEditing]= useState(false);
    const [editText, setEditText]= useState(todo.text);

    const handleEditSave= ()=> {
        if(editText.trim()){
            onEdit(todo.id, editText);
            setIsEditing(false);
        }
    };
    return(
        <li className="flex items-center justify-between p-4 border-b border-gray-100 bg-white hover: bg-gray-50 transition-all">
            <div className="flex items-center gap-3 flex-1">
                <input type="checkbox" checked= {todo.completed} onChange={()=>onToggle(todo.id)} className="w-5 h-5 cursor-pointer" />
                {isEditing ? (
                    <input type="text" value= {editText} className="border-b-2 border-blue-500 outline-none flex-1" onChange={(e)=> setEditText(e.target.value)} />
                ): (
                    <span className={`text-lg ${todo.completed? "line through text-gray-400": "text-gray-800"}`}>
                        {todo.text}
                    </span>
                )}
            </div>
            <div className="flex gap-2 ml-4">
                {isEditing?(
                    <button onClick={handleEditSave} className="text-green-600 font-medium px-2 py-2">Save</button>
                ) : (
                    <button onClick= {()=> setIsEditing(true)} className="text-blue-600 font-medium px-2 py-2">Edit</button>
                )}
                <button onClick={()=> onDelete(todo.id)} className="text-red-500 font-medium px-2 py-2 hover:text-red-700">Delete</button>
            </div>

        </li>
    )
}
export default ToDoItem;