import { Navbar } from "react-bootstrap";
import "./App.css";
import Header from "./components/Header";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";



function App() {
  return (
    <>
     <Header/>
      <Home/>
      <Footer/>
    </>
  );
}

export default App;
