import "./App.css";

import Profile from "./component/profile";
import Counter from "./component/counter";
import Todo from "./component/todo";
import Footer from "./component/footer";


function App() {
  return (
    <div className="main">

      <div className="header">
        <h1> Smart Student Task Manager 📋</h1>
      </div>

      <div className="container">

        
        <div className="left"  >
          <Profile  nam="Salma" age="19" im="_.jpeg"/>
          <Counter />
        </div>

      
        <div className="right">
          <Todo />
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default App;