import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import Logo from "./Logo";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    searchQuery,
    setSearchQuery,
    cartCount,
  } = useAppContext();

  // Handle scroll for glass effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/");
    toast.success("Logged out successfully");
  };

  const NavLink = ({ to, children }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`relative py-1 text-sm font-bold transition-colors ${
          isActive ? "text-primary" : "text-gray-500 hover:text-gray-900"
        }`}
      >
        {children}
        {isActive && (
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"></span>
        )}
      </Link>
    );
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? "glass border-b border-gray-200/50 py-2 shadow-sm" : "bg-white border-b border-gray-100 py-3"
    }`}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16 lg:px-24 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <Logo className="w-8 h-8 md:w-10 md:h-10" />
        </Link>

        {/* Desktop Navigation & Search */}
        <div className="hidden md:flex items-center flex-1 justify-center gap-12">
          {/* Main Links */}
          <div className="flex items-center gap-8">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Shop</NavLink>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md relative group">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for groceries..."
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-2.5 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-6">
          {/* Cart */}
          <button 
            onClick={() => navigate("/cart")}
            className="relative p-2.5 hover:bg-gray-50 rounded-2xl transition-colors group"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700 group-hover:text-primary transition-colors">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span className="absolute top-1 right-1 w-5 h-5 bg-primary text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white">
              {cartCount()}
            </span>
          </button>

          {/* User Profile / Login */}
          <div className="hidden sm:block">
            {user ? (
              <div className="relative group">
                <div className="flex items-center gap-3 p-1.5 pr-4 hover:bg-gray-50 rounded-full border border-transparent hover:border-gray-100 cursor-pointer transition-all">
                  <img 
                    src={user.image && !user.image.startsWith('http') ? `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff` : user.image || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`} 
                    alt={user.name} 
                    className="w-8 h-8 rounded-full object-cover shadow-sm"
                  />
                  <span className="text-sm font-bold text-gray-700">{user.name.split(' ')[0]}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover:rotate-180 transition-transform">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </div>
                
                {/* Dropdown Menu */}
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-3xl shadow-2xl border border-gray-100 py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-50 overflow-hidden">
                  <button onClick={() => navigate("/profile")} className="w-full text-left px-6 py-2.5 text-sm font-bold text-gray-600 hover:bg-indigo-50 hover:text-primary transition-colors">Profile</button>
                  <button onClick={() => navigate("/my-orders")} className="w-full text-left px-6 py-2.5 text-sm font-bold text-gray-600 hover:bg-indigo-50 hover:text-primary transition-colors">My Orders</button>
                  <div className="h-px bg-gray-50 my-2"></div>
                  <button onClick={logout} className="w-full text-left px-6 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 transition-colors">Logout</button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowUserLogin(true)}
                className="btn-primary !px-8 !py-2.5"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setOpen(!open)}
            className="p-2 md:hidden text-gray-600 hover:bg-gray-50 rounded-xl transition-colors"
          >
            {open ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl transition-all duration-300 origin-top ${
        open ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
      }`}>
        <div className="p-6 space-y-6">
          <div className="space-y-4">
             <Link onClick={() => setOpen(false)} to="/" className="block text-lg font-black text-gray-900">Home</Link>
             <Link onClick={() => setOpen(false)} to="/products" className="block text-lg font-black text-gray-900">Shop All</Link>
          </div>
          
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 pl-12 outline-none font-bold"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </div>

          {user ? (
            <div className="space-y-4 pt-6 border-t border-gray-100">
               <div className="flex items-center gap-4 mb-6">
                 <img src={user.image && !user.image.startsWith('http') ? `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff` : user.image || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`} className="w-12 h-12 rounded-full object-cover" alt="" />
                 <div>
                   <p className="font-black text-gray-900">{user.name}</p>
                   <p className="text-xs text-gray-400 font-bold uppercase">{user.email}</p>
                 </div>
               </div>
               <button onClick={() => {navigate("/profile"); setOpen(false);}} className="w-full text-left font-bold text-gray-600 py-2">Profile</button>
               <button onClick={() => {navigate("/my-orders"); setOpen(false);}} className="w-full text-left font-bold text-gray-600 py-2">My Orders</button>
               <button onClick={logout} className="w-full text-left font-bold text-red-500 py-2">Logout</button>
            </div>
          ) : (
            <button onClick={() => {setShowUserLogin(true); setOpen(false);}} className="w-full btn-primary !py-4">Login to Account</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

