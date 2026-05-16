import { useState } from "react";


function Counter() {

  let [count, setCount] = useState(5);
  function minus() {
    if(count > 0){
        setCount(count - 1)
    }else{
        setCount(0)
    }
    
  }

  return (
    <div className="card counter">

      <h2>Study Counter</h2>
      <h3>
        Total Study Sessions: <span>{count}</span>
      </h3>

      <div className="btns">

        <button
          className="green"
          onClick={() => setCount(count + 1)}
        >
          Increment (+)
        </button>

        <button
          className="yellow"
          onClick={minus}
        >
          Decrement (-)
        </button>

      </div>

      <button
        className="reset"
        onClick={() => setCount(0)}
      >
        Reset
      </button>

    </div>
  );
}

export default Counter;