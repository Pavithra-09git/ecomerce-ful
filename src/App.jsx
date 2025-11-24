
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react'
import Login from './Login'
import './App.css'
import Navbar from './Navbar'
import Footer from './Footer';

  import { Outlet } from 'react-router-dom';




function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <>

      <Navbar/>
   <Outlet/>
      <Footer/>
      {/* {!isLoggedIn ? (
        <Login onLogin={() => setIsLoggedIn(true)} />
      ) : (
        <div className="home-page">
          <h1>Welcome to LoomAura ✨</h1>
          <p>You’re now logged in. Explore the collection!</p>
        </div>
      )} */}
    
    </>
  )
}

export default App
