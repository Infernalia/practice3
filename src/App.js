import {Routes, Route} from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import NavigationBar from "./Components/NavigationBar";

function App() {

  return (

    <div basename = "./practice3" className="App">

       <center>

      <NavigationBar/>

      <Routes>

        <Route path="/" element={<Home/>} /> |
        <Route path="/about" element={<About/>} /> |
        <Route path="/contact" element={<Contact/>} />

      </Routes>

    </center>

    </div>

  );

}

export default App;
