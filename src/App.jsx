import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Routing from "./Routing/Routing";
import Footer from "./Layouts/Footer";


function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Routing searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      <Footer/>
    </>
  );
}

export default App;
