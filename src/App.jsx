import { useState } from "react";
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Skills from './components/Skill/Skills'
import Services from "./components/Sevices/Services";
import Portfolio from './components/Portfolio/Portfolio'
import Number from './components/Number/Number'
import Testimonials from './components/Testimonials/Testimonials'
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  const[count, setCount]= useState(0)
  return(
    <>
      <Navbar/>
      <Hero/>
      <Skills/>
      <Services/>
      <Portfolio/>
      <Number/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </>
  )
}
export default App