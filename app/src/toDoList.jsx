import { useState } from "react";

//Component names should start with a capital letter
function ToDoListApp(){
    const [tasks, setTask]=useState([]);

    const [newTask, setNewTask] = useState("");

    function handleChange(e){
        setNewTask(e.target.value);
    }

    function handleSubmit(e){
        e.preventDefault();
    }

    function addTask(){
        if(newTask.trim() !=="")
        {
            setTask(t=> [...t, newTask]);
            setNewTask("");
        }
        else{
            alert("Cannot add an Empty Task");
        }
    }

    const deleteTask=(index)=>{
        if(index>=0){
            const updatedTasks = tasks.filter((_, i) => i !== index);
            setTask(updatedTasks);

        }
        else{
            alert("Cannot delete an empty task");
        }

    }

    return(
        <>
        <div className="list-form">
            <fieldset style={{border:"2px solid white",borderRadius:"20px",padding:"20px", width:"250px"}}>
                <legend style={{fontWeight:"bolder"}}>To Do List App</legend>
                <form onSubmit={handleSubmit}>
                    <input 
                    type="text"
                    name="task"
                    value={newTask}
                    placeholder="Input Task"
                    onChange={handleChange} style={
                        {borderRadius:"6px", padding:"5px", width:"200px"}
                    }></input><br></br>
                    <br></br>
                    <button type="button" onClick={addTask} style={{backgroundColor:"green",border:"2px solid white"}}>Add</button>
                    

                </form>
            </fieldset>
        </div>
        <div className="tasks" style={{marginTop:"20px", padding:"10px"}}>
            <ol style={{listStyleType:"none", paddingLeft:"20px"}}>
                {tasks.map((task,index)=>
                    <li key={index} style={{marginBottom:"10px", backgroundColor:"lightgrey", padding:"10px", borderRadius:"6px", color:"black",fontWeight:"bolder"}}>
                        <span>{task}</span>
                        <button type="button" onClick={() => deleteTask(index)} style={{margin:"10px"}}>Delete</button>
                        </li>         
                )}
            </ol>
            
        </div>
        </>
    );
}

export default ToDoListApp;