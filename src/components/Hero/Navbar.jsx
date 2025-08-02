import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiHeart } from "react-icons/bi";
import { AiOutlineClose, AiOutlineUser } from "react-icons/ai";
import { HiMenuAlt1 } from "react-icons/hi";
import { auth } from '../../firebaseConfig';
import { signOut } from 'firebase/auth';

const Navbar = ({ toggleSidebar }) => {  
  const [toggle, setToggle] = useState(false);
  const [user, setUser] = useState(null);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for user in localStorage
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData) {
      setUser(userData);
    }

    // Listen for auth state changes
    const unsubscribe = auth.onAuthStateChanged((authUser) => {
      if (authUser) {
        const userData = {
          uid: authUser.uid,
          email: authUser.email,
          displayName: authUser.displayName,
          firstName: authUser.displayName?.split(' ')[0] || 'User',
          isAdmin: user?.isAdmin || false // Preserve admin status
        };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
      } else {
        setUser(null);
        localStorage.removeItem('user');
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      localStorage.removeItem('user');
      navigate('/signin');
    } catch (error) {
      console.error("Error logging out:", error);
      alert("Error logging out: " + error.message);
    }
  };

  const NavLink = ({ to, text, onClick, mobile }) => (
    <Link 
      to={to} 
      onClick={onClick}
      className={`hover:bg-gray-600 px-4 py-2 rounded-md ${mobile ? 'block' : ''} transition-colors duration-200`}
    >
      {text}
    </Link>
  );

  return (
    <>
      <div className="flex items-center justify-between p-4 bg-gray-800 text-white sticky top-0 z-50">
        {/* Sidebar Toggle Button */}
        <button 
          onClick={toggleSidebar} 
          className="lg:hidden text-white mr-4 focus:outline-none"
          aria-label="Toggle sidebar"
        >
          <HiMenuAlt1 size={28} />
        </button>

        {/* Logo */}
        <Link 
          to="/" 
          className="text-2xl flex items-center font-semibold hover:text-gray-300 transition-colors duration-200"
        >
          <BiHeart className="mr-2" />
          ServeSmiles
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex space-x-6 items-center">
          <NavLink to="/" text="Home" />
          <NavLink to="/events" text="Events" />
          <NavLink to="/volunteers" text="Volunteers" />
          <NavLink to="/news" text="News" />
          <NavLink to="/contact" text="Contact Us" />
          
          {user && user.isAdmin && <NavLink to="/admin" text="Admin" />}
          
          {!user ? (
            <NavLink to="/signin" text="Sign In" />
          ) : (
            <div className="relative">
              <button 
                onClick={() => setProfileDropdown(!profileDropdown)}
                className="flex items-center space-x-2 hover:bg-gray-700 px-3 py-2 rounded-md transition-colors duration-200 focus:outline-none"
                aria-label="User profile"
              >
                <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                  {user.firstName?.[0] || <AiOutlineUser />}
                </div>
                <span>{user.firstName || 'User'}</span>
              </button>
              
              {profileDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 text-gray-800">
                  <div className="px-4 py-2 border-b">
                    <p className="font-semibold">{user.firstName || 'User'}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <NavLink 
                    to="/profile" 
                    text="My Profile"
                    onClick={() => setProfileDropdown(false)}
                  />
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 focus:outline-none"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          {toggle ? (
            <AiOutlineClose 
              onClick={() => setToggle(false)} 
              size={30} 
              className="cursor-pointer hover:text-gray-300 transition-colors duration-200 focus:outline-none" 
              aria-label="Close menu"
            />
          ) : (
            <HiMenuAlt1 
              onClick={() => setToggle(true)} 
              size={30} 
              className="cursor-pointer hover:text-gray-300 transition-colors duration-200 focus:outline-none" 
              aria-label="Open menu"
            />
          )}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {toggle && (
        <div className="lg:hidden bg-gray-700 text-white py-4 px-6 space-y-3">
          <NavLink to="/" text="Home" onClick={() => setToggle(false)} mobile />
          <NavLink to="/events" text="Events" onClick={() => setToggle(false)} mobile />
          <NavLink to="/volunteers" text="Volunteers" onClick={() => setToggle(false)} mobile />
          <NavLink to="/news" text="News" onClick={() => setToggle(false)} mobile />
          <NavLink to="/contact" text="Contact Us" onClick={() => setToggle(false)} mobile />
          
          {user && user.isAdmin && (
            <NavLink to="/admin" text="Admin Panel" onClick={() => setToggle(false)} mobile />
          )}
          
          {!user ? (
            <NavLink to="/signin" text="Sign In" onClick={() => setToggle(false)} mobile />
          ) : (
            <>
              <div className="flex items-center space-x-3 px-4 py-2">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                  {user.firstName?.[0] || <AiOutlineUser size={20} />}
                </div>
                <div>
                  <p className="font-medium">{user.firstName || 'User'}</p>
                  <p className="text-sm text-gray-300">{user.email}</p>
                </div>
              </div>
              
              <NavLink 
                to="/profile" 
                text="My Profile" 
                onClick={() => setToggle(false)}
                mobile
              />
              <button
                onClick={() => {
                  handleLogout();
                  setToggle(false);
                }}
                className="w-full text-left px-4 py-2 rounded-md hover:bg-gray-600 text-red-400 focus:outline-none"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default Navbar;