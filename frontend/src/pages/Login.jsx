import React, { useState } from 'react'

const Login = ({ onLogin }) => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (!email.endsWith("@intucate.com"))
            return alert("Use @intucate.com email");
        if (password.length < 8)
            return alert("Password must be 8+ chars");

        localStorage.setItem("session", JSON.stringify({ email }));
        onLogin();
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

            {/* Login Card */}
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">

                {/* Heading */}
                <h1 className="text-3xl font-bold text-gray-800 text-center">
                    Intucate Admin
                </h1>
                <p className="text-gray-500 text-center mt-2 mb-8">
                    Sign in to access Diagnostic Console
                </p>
                {/* Email */}
                <div className="mb-5">
                    <label className="text-sm text-gray-600">Email</label>
                    <input
                        type="email"
                        placeholder="admin@intucate.com"
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full mt-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                </div>

                {/* Password */}
                <div className="mb-6">
                    <label className="text-sm text-gray-600">Password</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full mt-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                </div>

                {/* Button */}
                <button
                    onClick={handleLogin}
                    className="w-full bg-linear-to-r from-orange-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
                >
                    Login
                </button>

                <p className="text-xs text-gray-400 text-center mt-4">
                    Use any @intucate.com email • Password ≥ 8 chars
                </p>
            </div>
        </div >
    )
}

export default Login
