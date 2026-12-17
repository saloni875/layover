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
    Menu,
    ShieldCheck,
    UserRound,
    Package,
} from "lucide-react";

import useAuthStore from "../store/authStore";

function Navbar({ cartCount = 0, wishlistCount = 0 }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const isAuthenticated = useAuthStore(
        (state) => state.isAuthenticated
    );

    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);

    const isAdmin = isAuthenticated && user?.role === "admin";

    const closeMenu = () => setIsMenuOpen(false);

    const handleLogout = () => {
        logout();
        closeMenu();
        navigate("/");
    };

    const navLink =
        "text-sm font-semibold text-[#171717] hover:text-[#2563EB] transition-colors duration-200";

    const mobileLink =
        "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-[#171717] hover:bg-[#EAF2FF] hover:text-[#2563EB] transition-colors";

    return (
        <>
            {/* Main Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 h-[76px] bg-white border-b border-[#DCE7F7] shadow-sm">
                <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-5 md:px-8">

                    {/* Brand */}
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="flex flex-col leading-none"
                    >
                        <span className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold tracking-wide text-[#111827]">
                            ʟᴀʏᴏ(ꪜ)ᴇʀ⁷
                        </span>

                        <span className="mt-1 text-[9px] font-semibold tracking-[3px] uppercase text-[#2563EB]">
                            Style Your Everyday
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        <Link to="/" className={navLink}>Home</Link>
                        <Link to="/about" className={navLink}>Our Story</Link>
                        <Link to="/contact" className={navLink}>Contact</Link>

                        {isAuthenticated && (
                            <>
                                <Link to="/profile" className={navLink}>
                                    Profile
                                </Link>

                                <Link to="/my-orders" className={navLink}>
                                    My Orders
                                </Link>
                            </>
                        )}

                        {isAdmin && (
                            <Link
                                to="/admin"
                                className="flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8] transition-colors"
                            >
                                <ShieldCheck size={17} />
                                Admin
                            </Link>
                        )}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-4 md:gap-5">

                        <Link
                            to="/wishlist"
                            aria-label="Wishlist"
                            className="relative text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                        >
                            <Heart size={22} strokeWidth={2} />

                            {wishlistCount > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E53935] px-1 text-[10px] font-bold text-white">
                                    {wishlistCount > 99 ? "99+" : wishlistCount}
                                </span>
                            )}
                        </Link>

                        <Link
                            to="/cart"
                            aria-label="Shopping cart"
                            className="relative text-[#171717] hover:text-[#2563EB] transition-colors"
                        >
                            <ShoppingCart size={22} strokeWidth={2} />

                            {cartCount > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E53935] px-1 text-[10px] font-bold text-white">
                                    {cartCount > 99 ? "99+" : cartCount}
                                </span>
                            )}
                        </Link>

                        <div className="hidden lg:block h-6 w-px bg-[#DCE7F7]" />

                        {!isAuthenticated ? (
                            <div className="hidden lg:flex items-center gap-4">
                                <Link to="/login" className={navLink}>
                                    Login
                                </Link>

                                <Link
                                    to="/signup"
                                    className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1D4ED8] transition-colors"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        ) : (
                            <button
                                onClick={handleLogout}
                                className="hidden lg:flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#E53935] transition-colors"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(true)}
                            aria-label="Open menu"
                            className="lg:hidden text-[#171717]"
                        >
                            <Menu size={26} strokeWidth={2.2} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Drawer */}
            {isMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-[60]">
                    <button
                        aria-label="Close menu"
                        onClick={closeMenu}
                        className="absolute inset-0 bg-black/40"
                    />

                    <div className="absolute right-0 top-0 h-full w-[82%] max-w-[340px] overflow-y-auto bg-white p-6 shadow-xl">

                        <div className="mb-8 flex items-center justify-between border-b border-[#DCE7F7] pb-5">
                            <div>
                                <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#111827]">
                                    ʟᴀʏᴏ(ꪜ)ᴇʀ⁷
                                </h2>

                                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[2px] text-[#2563EB]">
                                    Style Your Everyday
                                </p>
                            </div>

                            <button
                                onClick={closeMenu}
                                aria-label="Close menu"
                                className="text-[#171717]"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="space-y-2">
                            <Link to="/" onClick={closeMenu} className={mobileLink}>
                                <Home size={19} /> Home
                            </Link>

                            <Link to="/about" onClick={closeMenu} className={mobileLink}>
                                <Info size={19} /> Our Story
                            </Link>

                            <Link to="/contact" onClick={closeMenu} className={mobileLink}>
                                <Phone size={19} /> Contact
                            </Link>

                            <Link to="/wishlist" onClick={closeMenu} className={mobileLink}>
                                <Heart size={19} className="text-[#2563EB]" /> Wishlist
                            </Link>

                            <Link to="/cart" onClick={closeMenu} className={mobileLink}>
                                <ShoppingCart size={19} /> Cart

                                {cartCount > 0 && (
                                    <span className="ml-auto rounded-full bg-[#E53935] px-2 py-0.5 text-xs text-white">
                                        {cartCount > 99 ? "99+" : cartCount}
                                    </span>
                                )}
                            </Link>

                            {isAuthenticated && (
                                <>
                                    <Link to="/profile" onClick={closeMenu} className={mobileLink}>
                                        <UserRound size={19} /> Profile
                                    </Link>

                                    <Link to="/my-orders" onClick={closeMenu} className={mobileLink}>
                                        <Package size={19} /> My Orders
                                    </Link>
                                </>
                            )}
                        </div>

                        <div className="my-5 border-t border-[#DCE7F7]" />

                        {!isAuthenticated ? (
                            <div className="space-y-2">
                                <Link to="/login" onClick={closeMenu} className={mobileLink}>
                                    Login
                                </Link>

                                <Link
                                    to="/signup"
                                    onClick={closeMenu}
                                    className="block rounded-lg bg-[#2563EB] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                                >
                                    Create Account
                                </Link>
                            </div>
                        ) : (
                            <>
                                {isAdmin && (
                                    <Link
                                        to="/admin"
                                        onClick={closeMenu}
                                        className={mobileLink}
                                    >
                                        <ShieldCheck size={19} /> Admin Panel
                                    </Link>
                                )}

                                <button
                                    onClick={handleLogout}
                                    className={`${mobileLink} w-full text-left hover:text-[#E53935]`}
                                >
                                    <LogOut size={19} /> Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* Mobile Bottom Navigation */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex h-[62px] items-center justify-around border-t border-[#DCE7F7] bg-white shadow-[0_-3px_12px_rgba(0,0,0,0.06)]">

                <Link
                    to="/"
                    className="flex flex-col items-center gap-1 text-[#171717] hover:text-[#2563EB]"
                >
                    <Home size={19} />
                    <span className="text-[10px] font-semibold">Home</span>
                </Link>

                <Link
                    to="/wishlist"
                    className="flex flex-col items-center gap-1 text-[#2563EB] hover:text-[#1D4ED8]"
                >
                    <Heart size={19} />
                    <span className="text-[10px] font-semibold">Wishlist</span>
                </Link>

                {isAuthenticated ? (
                    <Link
                        to="/my-orders"
                        className="flex flex-col items-center gap-1 text-[#171717] hover:text-[#2563EB]"
                    >
                        <Package size={19} />
                        <span className="text-[10px] font-semibold">Orders</span>
                    </Link>
                ) : (
                    <Link
                        to="/login"
                        className="flex flex-col items-center gap-1 text-[#171717] hover:text-[#2563EB]"
                    >
                        <UserRound size={19} />
                        <span className="text-[10px] font-semibold">Account</span>
                    </Link>
                )}

                <Link
                    to="/cart"
                    className="flex flex-col items-center gap-1 text-[#171717] hover:text-[#2563EB]"
                >
                    <ShoppingCart size={19} />
                    <span className="text-[10px] font-semibold">Cart</span>
                </Link>
            </div>
        </>
    );
}

export default Navbar;