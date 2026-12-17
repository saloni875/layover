import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LockKeyhole, Mail } from "lucide-react";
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
        <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F8FAFF] px-5 py-12">

            <div className="w-full max-w-md">

                {/* Heading */}
                <div className="mb-8 text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-blue-600">
                        Welcome Back
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Login to Your Account
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-gray-500">
                        Sign in to continue exploring and shopping.
                    </p>
                </div>

                {/* Login Form */}
                <form
                    onSubmit={handleSubmit}
                    className="border border-blue-100 bg-white p-6 shadow-sm sm:p-9"
                >

                    <div className="mb-6">
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="email"
                                id="email"
                                required
                                autoComplete="email"
                                placeholder="Enter your email"
                                className="w-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="mb-5">
                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                            Password
                        </label>

                        <div className="relative">
                            <LockKeyhole
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="password"
                                id="password"
                                required
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                className="w-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {message && (
                        <p
                            role="alert"
                            className="mb-4 border border-red-100 bg-red-50 px-3 py-2 text-center text-sm text-red-600"
                        >
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-3 flex w-full items-center justify-center bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                    <div className="mt-7 border-t border-gray-100 pt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Don't have an account?{" "}
                            <button
                                type="button"
                                onClick={() => navigate("/signup")}
                                className="font-semibold text-blue-600 transition hover:text-blue-800"
                            >
                                Create an account
                            </button>
                        </p>
                    </div>

                </form>

                {/* Bottom Note */}
                <p className="mt-6 text-center text-xs text-gray-400">
                    Your shopping journey starts here.
                </p>

            </div>
        </main>
    );
}

export default Login;