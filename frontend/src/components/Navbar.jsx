import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ShoppingCart,
    Heart,
    X,
    LogOut,
    Home,
    Info,
    Phone,
    LogIn,
    ShieldCheck,
    UserRound,
    Package,
    UserPlus
} from "lucide-react";

import useAuthStore from "../store/authStore";

function Navbar({ cartCount = 0, wishlistCount = 0 }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navigate = useNavigate();

    const isAuthenticated = useAuthStore(
        (state) => state.isAuthenticated
    );

    const user = useAuthStore(
        (state) => state.user
    );

    const logout = useAuthStore(
        (state) => state.logout
    );

    const isAdmin = isAuthenticated && user?.role === "admin";

    const handleMenuClick = () => {
        setIsMenuOpen(prev => !prev);
    };

    const handleLogout = () => {
        logout();
        setIsMenuOpen(false);
        navigate("/");
    };

    return (
        <>
            <nav className="nav-bar flex justify-between items-center bg-gradient-to-r from-pink-300 via-white to-pink-400 bg-pink-300 h-16 px-4 fixed top-0 left-0 right-0 w-full z-50 shadow-md mx-auto sm:px-6 sm:py-4">
                {/* Desktop Navbar */}
                <div className="hidden lg:flex w-full flex justify-between items-center">

                    <div className="nav-bar-left flex items-center gap-6">
                        <Link to="/" className="flex items-center gap-2">
                            <img
                                src="/logo.jpeg"
                                alt="logo"
                                className="h-14 md:h-16 w-auto rounded-full"
                            />
                        </Link>
                    </div>

                    <Link to="/">
                        <h1 className="text-2xl font-bold font-['Playfair_Display'] cursor-pointer">
                            ShopWithSamy <span className="text-pink-400">♡</span>
                        </h1>
                    </Link>

                    <div className="nav-bar-right flex items-center gap-6">

                        <Link to="/" className="text-lg font-semibold hover:text-pink-600 transition-colors duration-300 relative group font-medium cursor-pointer">
                            Home
                            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-500 transition-all duration-500 group-hover:w-full"></span>
                        </Link>
                        <Link
                            to="/cart"
                            className="relative inline-flex items-center ml-4 hover:text-pink-600 transition-colors duration-300"
                        >
                            <ShoppingCart size={22} />

                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-pink-600 text-white text-xs flex items-center justify-center">
                                    {cartCount > 99 ? "99+" : cartCount}
                                </span>
                            )}
                        </Link>

                        <Link to="/wishlist" className="text-lg font-semibold hover:text-pink-600 transition-colors duration-300 ml-4 relative group font-medium">
                            <Heart className="inline-block mr-1" size={22} />
                            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-500 transition-all duration-500 group-hover:w-full"></span>
                        </Link>


                        {isAuthenticated && (
                            <>
                                <Link
                                    to="/profile"
                                    className="text-lg font-semibold hover:text-pink-600 transition-colors duration-300 ml-4 flex items-center gap-1"
                                >
                                    <UserRound size={20} />
                                    Profile
                                </Link>

                                <Link
                                    to="/my-orders"
                                    className="text-lg font-semibold hover:text-pink-600 transition-colors duration-300 ml-4 flex items-center gap-1"
                                >
                                    <Package size={20} />
                                    My Orders
                                </Link>
                            </>
                        )}

                        {!isAuthenticated ? (
                            <>
                                <Link to="/signup" className="text-lg font-semibold hover:text-pink-600 transition-colors duration-300 ml-4 relative group font-medium">
                                    Signup
                                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-500 transition-all duration-500 group-hover:w-full"></span>
                                </Link>

                                <Link to="/login" className="text-lg font-semibold hover:text-pink-600 transition-colors duration-300 ml-4 relative group font-medium">
                                    Login
                                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-pink-500 transition-all duration-500 group-hover:w-full"></span>
                                </Link>
                            </>
                        ) : (
                            <>
                                {isAdmin && (
                                    <Link
                                        to="/admin"
                                        className="text-lg font-semibold bg-gradient-to-r from-pink-400 via-white to-pink-400 p-2 rounded-xl hover:text-pink-700 transition-colors duration-300 ml-4 flex items-center gap-2"
                                    >
                                        <ShieldCheck size={20} />
                                        Admin Panel 🔒

                                    </Link>
                                )}

                                <button
                                    onClick={handleLogout}
                                    className="text-lg font-semibold hover:text-red-600 transition-colors duration-300 ml-4 flex items-center gap-2"
                                >
                                    <LogOut size={20} />
                                    Logout
                                </button>
                            </>
                        )}

                    </div>
                </div>

                {/* Mobile Navbar */}
                <div className="block lg:hidden flex justify-between gap-4 items-center w-full h-16 shrink-0">

                    <button
                        className="text-2xl font-bold text-gray-800 hover:text-pink-400 transition-colors duration-300"
                        onClick={handleMenuClick}
                    >
                        ☰
                    </button>

                    {/* Mobile Menu Drawer */}
                    <div className={`fixed top-2 left-0 transition-transform ease-in-out duration-500 bg-pink-100 w-[70%] h-[70vh] ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} p-8 z-40 rounded-l-xl`}>

                        <button
                            onClick={() => setIsMenuOpen(false)}
                            className="absolute top-4 right-4 text-xl p-2"
                        >
                            <X size={24} />
                        </button>

                        <Link to="/" onClick={() => setIsMenuOpen(false)} className="px-5 py-3 flex items-center gap-3 hover:bg-pink-200 cursor-pointer">
                            <Home size={20} />
                            <span>Home</span>
                        </Link>

                        <Link to="/about" onClick={() => setIsMenuOpen(false)} className="px-5 py-3 flex items-center gap-3 hover:bg-pink-200 cursor-pointer">
                            <Info size={20} />
                            <span>About</span>
                        </Link>

                        <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="px-5 py-3 flex items-center gap-3 hover:bg-pink-200 cursor-pointer">
                            <Phone size={20} />
                            <span>Contact</span>
                        </Link>

                        <Link to="/wishlist" onClick={() => setIsMenuOpen(false)} className="px-5 py-3 flex items-center gap-3 hover:bg-pink-200 cursor-pointer">
                            <Heart size={20} />
                            <span>Wishlist</span>
                        </Link>

                        <Link
                            to="/cart"
                            className="px-5 py-3 flex items-center gap-3 hover:bg-pink-200 cursor-pointer"
                        >
                            <ShoppingCart size={22} />
                            <span>Cart</span>

                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-pink-600 text-white text-xs flex items-center justify-center">
                                    {cartCount > 99 ? "99+" : cartCount}
                                </span>
                            )}
                        </Link>
                        <div className="border-t my-2 border-gray-300 dark:border-gray-700"></div>

                        {!isAuthenticated ? (
                            <>
                                <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="px-5 py-3 flex items-center gap-3 hover:bg-pink-200 cursor-pointer">
                                    <LogIn size={20} />
                                    <span>Sign Up</span>
                                </Link>

                                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="px-5 py-3 flex items-center gap-3 hover:bg-pink-200 cursor-pointer">
                                    <LogIn size={20} />
                                    <span>Login</span>
                                </Link>
                            </>
                        ) : (
                            <>
                                {isAdmin && (
                                    <Link
                                        to="/admin"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="px-5 py-3 text-bold flex bg-gradient-to-r from-pink-400 via-white to-pink-400 p-2 items-center gap-3  cursor-pointer"
                                    >
                                        <ShieldCheck size={20} />
                                        <span>🔒Admin Panel</span>
                                    </Link>
                                )}

                                <button
                                    onClick={handleLogout}
                                    className="px-5 py-3 flex items-center gap-3 text-left hover:text-red-700 text-bold transition-colors"
                                >
                                    <LogOut size={20} />
                                    <span>Logout</span>
                                </button>
                            </>
                        )}

                    </div>

                    <Link to="/">
                        <h1 className="text-2xl font-bold font-['Playfair_Display'] cursor-pointer">
                            ShopWithSamy
                        </h1>
                    </Link>

                    <Link
                        to="/cart"
                        className="relative inline-flex items-center ml-4 hover:text-pink-600 transition-colors duration-300"
                    >
                        <ShoppingCart size={22} />

                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-pink-600 text-white text-xs flex items-center justify-center">
                                {cartCount > 99 ? "99+" : cartCount}
                            </span>
                        )}
                    </Link>

                    <Link to="/wishlist" className="text-lg font-semibold hover:text-pink-600 transition-colors duration-300 ml-4 relative group font-medium">
                        <Heart className="inline-block mr-1" size={22} />
                    </Link>

                </div>


            </nav>

            {/* Mobile Quick Navigation */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 w-full h-16 z-50 bg-gradient-to-r from-pink-200 via-white to-pink-300 bg-white border-t border-pink-200 shadow-[0_-3px_12px_rgba(0,0,0,0.08)] flex items-center justify-around font-['Playfair_Display'] ">

                {isAuthenticated ? (
                    <Link
                        to="/"
                        className="flex items-center gap-1 text-bold font-large text-gray-900 hover:text-pink-600"
                    >
                        <Home size={21} />
                        <span>Home</span>
                    </Link>
                ) : (
                    <Link
                        to="/signup"
                        className="flex items-center gap-1 text-bold font-large text-gray-900 hover:text-pink-600"
                    >
                        <UserPlus size={17} />
                        <span>Signup</span>
                    </Link>
                )}

                <Link
                    to="/my-orders"
                    className="flex items-center gap-1 text-bold font-large text-gray-900 hover:text-pink-600"
                >
                    <Package size={17} />
                    <span>My Orders</span>
                </Link>

                <Link
                    to="/profile"
                    className="flex items-center gap-1 text-bold font-large text-gray-900 hover:text-pink-600"
                >
                    <UserRound size={17} />
                    <span>Profile</span>
                </Link>

            </div>
        </>
    );
}

export default Navbar;