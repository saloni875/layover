import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, UserPlus } from "lucide-react";
import useAuthStore from "../store/authStore";

function SignUP() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const signup = useAuthStore((state) => state.signup);
    const loading = useAuthStore((state) => state.loading);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        if (password.length < 6) {
            setMessage("Password must be at least 6 characters.");
            return;
        }

        try {
            await signup({
                name: fullName,
                email,
                password,
            });

            navigate("/");
        } catch (error) {
            if (error.response?.status === 409) {
                setMessage("This email is already registered. Please log in.");
            } else {
                setMessage(
                    error.response?.data?.message ||
                    "Signup failed. Please try again."
                );
            }
        }
    };

    return (
        <main className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-white px-4 py-12 sm:py-16">

            <div className="w-full max-w-md">

                <div className="text-center mb-8">
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                        <UserPlus size={26} />
                    </div>

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
                        Create Your Account
                    </p>

                    <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
                        Join ʟᴀʏᴏ(ꪜ)ᴇʀ⁷
                    </h1>

                    <p className="mt-3 text-sm text-gray-500">
                        Create an account and make every day a little more stylish.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8"
                >

                    <div className="space-y-5">

                        <div>
                            <label
                                htmlFor="fullName"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Full Name
                            </label>

                            <div className="relative">
                                <User
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    type="text"
                                    name="fullName"
                                    id="fullName"
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email"
                                    name="email"
                                    id="email"
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                            </div>
                            <p className="mt-1.5 text-xs text-gray-400">
                                Use at least 6 characters.
                            </p>
                        </div>

                        <div>
                            <label
                                htmlFor="confirmPassword"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Confirm Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    type="password"
                                    name="confirmPassword"
                                    id="confirmPassword"
                                    placeholder="Enter your password again"
                                    autoComplete="new-password"
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                                    required
                                />
                            </div>
                        </div>

                    </div>

                    {message && (
                        <p
                            role="alert"
                            className="mt-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-center text-sm text-red-600"
                        >
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                    <div className="my-6 flex items-center gap-4">
                        <hr className="flex-1 border-gray-200" />
                        <span className="text-xs font-medium uppercase text-gray-400">
                            or
                        </span>
                        <hr className="flex-1 border-gray-200" />
                    </div>

                    <button
                        type="button"
                        disabled
                        className="flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-400 opacity-70"
                    >
                        Continue With Google
                    </button>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                        >
                            Log in
                        </Link>
                    </p>

                </form>

                <p className="mt-6 text-center text-xs text-gray-400">
                    By creating an account, you agree to our store terms and policies.
                </p>

            </div>
        </main>
    );
}

export default SignUP;