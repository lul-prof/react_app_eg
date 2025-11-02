import Count from './counter'
import ToDoListApp from './toDoList.jsx'
import './App.css'

function App() {
  return(
    <>
      <div className='counter-app'>
        <Count />
      </div>

      <div className='to-do-list-app' style={{marginTop:"40px"}}>
         <ToDoListApp /> 
      </div>
      
    </>
  );

}

export default App
