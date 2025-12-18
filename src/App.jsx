import React from 'react'
import "./App.css";
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './Pages/Home';
import Nopage from './Pages/Nopage';
import Mainpg from './Pages/Mainpg';
const App = () => {
  return (
 <BrowserRouter>
   

     
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="*" element={<Nopage/>} />
         <Route path="/mainpage" element={<Mainpg/>} />
       
      </Routes>
    </BrowserRouter>  )
}

export default App