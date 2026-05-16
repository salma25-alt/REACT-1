import { useState } from "react";


function Todo() {

  let [task, setTask] = useState("");
  let [tasks, setTasks] = useState([]);

  function newTask(e){
    setTask(e.target.value)
  }


  function addTask() {

    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  }

  function deleteTask(index) {

    let newTasks = tasks.filter((item, i) => i !== index);
    setTasks(newTasks);
  }



  return (
    <div>

      <h2 className="task-heading">
        Task Management Area
      </h2>

      {/* Input Area */}
      <div className="card">

        <h3>Add Task</h3>

        <div className="input-area">

          <input
            type="text"
            placeholder="Enter a new daily task..."
            value={task}
            onChange={newTask}
          />

          <button onClick={addTask}>
            Add Task (+)
          </button>

        </div>

        <p className="preview">
          Live Input Preview: {task}
        </p>

      </div>

      {/* Todo List */}
      <div className="card todo-card">

        <h3>Todo List </h3>

        {
          tasks.map((item, index) => (

            <div className="todo" key={index}>

              <div className="left-todo">

                <input type="checkbox" />

                <p>{item}</p>

              </div>

              <button
                className="delete"
                onClick={() => deleteTask(index)}
              >
                🗑️
              </button>

            </div>
          ))
        }

      </div>

      {/* Conditional Rendering */}
      <div className="card empty">

        <h3>Conditional Rendering</h3>

        {
          tasks.length === 0
            ? <p>No tasks available 🎉</p>
            : <p>{tasks.length} Tasks Available ✅</p>
        }

      </div>

    </div>
  );
}

export default Todo;