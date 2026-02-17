import React, { useState } from 'react'
import Login from './Login'
import Admin from './Admin'
import Navbar from '../components/Navbar'

const Home = () => {

    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("session"));

    const handleLoginSuccess = () => {
        localStorage.setItem("session", "true");
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        localStorage.removeItem("session");
        setIsLoggedIn(false);
    };

    return (
        <div>
            {isLoggedIn ? (
                <>
                    <Navbar onLogout={handleLogout} />
                    <Admin />
                    {/* <button onClick={handleLogout}>Logout</button> */}
                </>
            ) : (
                <Login onLogin={handleLoginSuccess} />
            )}
        </div>
    )
}

export default Home
