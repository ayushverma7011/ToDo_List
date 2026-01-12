import ToDoItem from "./ToDoItem";

function ToDoList({todos, onToggle, onDelete, onEdit}){
    return(
        <div className="mt-4">
            {
                todos.length===0 ?(<p className="text-gray-600 text-center">No Task Assigned</p>) :(
                    <ul>
                        {todos.map((todo)=> (
                            <ToDoItem
                                key={todo.id}
                                todo={todo}
                                onDelete={onDelete}
                                onToggle={onToggle}
                                onEdit={onEdit}
                            />
                        ))}
                    </ul>
                )
            }
        </div>
    );
}
export default ToDoList;