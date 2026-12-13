import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useAuthStore from "../store/authStore";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();
    const location = useLocation();

    const redirectPath = location.state?.from?.pathname || "/";

    const login = useAuthStore((state) => state.login);
    const loading = useAuthStore((state) => state.loading);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            await login({
                email,
                password,
            });

            navigate(redirectPath, { replace: true });
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Invalid email or password."
            );
        }
    };

    return (
        <div className="home-container flex flex-col items-center justify-center mt-20">

            <p className="text-2xl font-bold text-center mt-4 text-pink-400 mt-4" style={{ fontFamily: "Dancing Script, cursive" }}>
                Join us for your little thing!
            </p>

            <h1 className="text-4xl font-bold text-center font-['Playfair_Display']">
                Login to ShopWithSamy
            </h1>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col justify-center w-[90%] max-w-sm rounded-2xl mb-4 shadow-md bg-pink-50 border border-pink-200 mt-8 p-4"
            >

                <div className="mb-4">
                    <label htmlFor="email" className="block text-[1.1rem] font-medium text-pink-600">
                        Email:
                    </label>

                    <input
                        type="email"
                        id="email"
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 px-4 py-2"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="mb-4">
                    <label htmlFor="password" className="block text-[1.1rem] font-medium text-pink-600">
                        Password:
                    </label>

                    <input
                        type="password"
                        id="password"
                        required
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 px-4 py-2"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                {message && (
                    <p className="text-sm text-red-500 text-center mt-2">
                        {message}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="flex justify-center items-center mt-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-pink-500 hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
                <p className="mt-6 text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <button
                        type="button"
                        onClick={() => navigate("/signup")}
                        className="font-semibold text-pink-600 hover:text-pink-700"
                    >
                        Sign up
                    </button>
                </p>

            </form>

        </div>
    );
}

export default Login;