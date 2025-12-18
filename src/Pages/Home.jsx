import React from 'react'
import Navbar from '../Components/Navbar'
import Mainpg from './Mainpg'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  return (
    <>
     <Navbar/>
     <div className="flex items-center px-[100px] justify-center h-[90vh]">
      <div className="text-center">
        <h1 className="text-4xl text-white font-bold ">Welcome to ComGen</h1>
        <p className="text-lg">Generate your components with AI</p>
        {/* Navigate to /mainpage on click */}
        <button
          className="mt-6 px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition duration-300"
          onClick={() => navigate('/mainpage')}
        >
          Get Started
        </button>
      </div>
     </div>
    </>
   
  
  )
}

export default Home