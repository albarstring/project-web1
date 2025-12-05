import { useState } from 'react'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import './index.css';


function App() {
  return (
    <>
      <Navbar />
      <Homepage />
      <Footer />
    </>
  )
}

export default App;
