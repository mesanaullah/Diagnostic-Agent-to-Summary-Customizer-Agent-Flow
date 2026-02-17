import React, { useState } from 'react'
import Login from '../pages/Login'
import Admin from '../pages/Admin'

const Navbar = ({ onLogout }) => {

    return (
        <div className="block sm:flex items-center justify-between bg-linear-to-r from-orange-500 via-pink-500 to-fuchsia-500 text-white px-8 py-4 shadow-lg">
            <div>
                <h1 className="text-3xl font-bold">Intucate Mini-Build</h1>
                <p className="opacity-90">Diagnostic Agent to Summary Customizer Agent Flow</p>
            </div>

            {/* Logout Button */}
            <div className='mt-2 sm:mt-0'>
                <button
                    className='w-auto sm:w-full px-6 py-2 bg-white text-black font-semibold rounded-md cursor-pointer active:bg-linear-to-r from-orange-500 to-pink-500 transition text-center'
                    onClick={onLogout}>Logout
                </button>
            </div>
        </div>
    )
}

export default Navbar
