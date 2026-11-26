import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
export const App = () => {
  return (
    <>
    <Navbar />
    <div className='flex'>
      <Sidebar/>
      <DashBoard/>
    </div>
    <Footer/>
    </>
  )
}

export default App
