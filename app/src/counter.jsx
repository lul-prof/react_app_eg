import { useState } from "react";

function Count(){
    const [count, setCount]= useState(0);

    const increment=()=>{
        setCount(count+1);
    }
    const decrement=()=>{
        setCount(count-1);
    }
    return(
        <>
        <fieldset style={{border:"2px solid white",borderRadius:"20px",padding:"20px", width:"250px"}}>
            <legend style={{fontWeight:"bolder"}}>Counter App</legend>
            <form>
                <label><span style={{fontWeight:"bolder",margin:"10px"}}>Count:</span> <span style={{backgroundColor:"grey",padding:"5px",borderRadius:"6px"}}>{count}</span></label><br></br><br></br>
                <button type='button' onClick={increment} style={{backgroundColor:"green",border:"2px solid white"}}>Increment</button><br></br><br></br>
                <button type='button' onClick={decrement} style={{backgroundColor:"red",border:"2px solid black"}}>Increment</button>
            </form>
        </fieldset>
        </>
    );
}

export default Count;