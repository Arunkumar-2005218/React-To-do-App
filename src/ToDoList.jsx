import React,{useState} from 'react'

const ToDoList = () => {
    const [task,setTask] = useState([""]);
    const [newTask, setNewTask] = useState("");
    function handleInputChange(event){
        setNewTask(event.target.value)

    }

function addTask(){
  if(newTask.trim() !== ""){
  setTask(t =>[...t,newTask]);
  setNewTask("");
  }

}
function deleteTask(index){
const upDatedTask = task.filter((_,i)  => i !== index);
setTask(upDatedTask);


}
 



  return (
    <div className='to-do-list'>
        <h1>To-Do-List</h1>
        <div>
            <input 
              type='text'  
              placeholder='Enter a item .....'
              value={newTask}
              onChange={handleInputChange}
              
                />
                <button className='add-btn' onClick={addTask}>
                    Add
                </button>
        </div>
        <ul>
          {task.map((task,index)=>{
            return(<li key={index}>
              <div className='text'>{task}</div>
              <button className='delete-btn' onClick={()=>deleteTask(index)}>Delete</button>
            </li>)
          })}
        </ul>
        </div>
  )
}

export default ToDoList