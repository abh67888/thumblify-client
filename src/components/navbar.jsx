import { MenuIcon, XIcon, LogOutIcon } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Check auth status whenever the URL changes
    useEffect(() => {
        const token = localStorage.getItem('token');
        setIsLoggedIn(!!token);
    }, [location.pathname]);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        const handleStorageChange = () => {
            setIsLoggedIn(!!localStorage.getItem('token'));
        };
        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const handleGetStarted = () => {
        navigate('/login');
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        navigate('/');
    };

    return (
        <>
            <motion.nav className={`sticky top-0 z-50 flex w-full items-center justify-between px-4 py-4 md:px-16 lg:px-24 transition-all duration-500 ${isScrolled ? 'bg-black/80 backdrop-blur-lg' : ''}`}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
                <Link to='/'>
                    <img src="/logo.svg" alt="logo" className="h-9 w-auto"/> 
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8 transition duration-500">
                    <Link to="/" className="hover:text-pink-300 transition">Home</Link>
                    
                    {isLoggedIn && (
                        <>
                            <Link to="/generate" className="hover:text-pink-300 transition">Generate</Link>
                            <Link to="/my-generations" className="hover:text-pink-300 transition">My Generations</Link>
                        </>
                    )}
                    
                    <Link to="/#contact" className="hover:text-pink-300 transition">Contact</Link>
                    
                    {isLoggedIn ? (
                        <button 
                            onClick={handleLogout} 
                            className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-gray-800 hover:bg-gray-700 active:scale-95 transition-all rounded-full font-medium"
                        >
                            <LogOutIcon className="size-4" />
                            Logout
                        </button>
                    ) : (
                        <button 
                            onClick={handleGetStarted} 
                            className="hidden md:block px-6 py-2.5 bg-pink-600 hover:bg-pink-700 active:scale-95 transition-all rounded-full font-medium"
                        >
                            Get Started
                        </button>
                    )}
                </div>

                {/* Mobile Hamburger Menu Button */}
                <button 
                    onClick={() => setIsOpen(true)} 
                    className="md:hidden transition active:scale-95"
                    aria-label="Open menu"
                >
                    <MenuIcon className='size-7' />
                </button>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-transform duration-400 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <button 
                    onClick={() => setIsOpen(false)} 
                    className='absolute top-6 right-6 rounded-full p-2 bg-white/10'
                    aria-label="Close menu"
                >
                    <XIcon className="size-6" />
                </button>

                <Link onClick={() => setIsOpen(false)} to="/" className="hover:text-pink-300 transition">Home</Link>
                
                {isLoggedIn && (
                    <>
                        <Link onClick={() => setIsOpen(false)} to="/generate" className="hover:text-pink-300 transition">Generate</Link>
                        <Link onClick={() => setIsOpen(false)} to="/my-generations" className="hover:text-pink-300 transition">My Generations</Link>
                    </>
                )}
                
                <Link onClick={() => setIsOpen(false)} to="/#contact" className="hover:text-pink-300 transition">Contact</Link>
                
                {isLoggedIn ? (
                    <button 
                        onClick={() => {
                            handleLogout();
                            setIsOpen(false);
                        }} 
                        className="px-8 py-3 bg-gray-800 hover:bg-gray-700 active:scale-95 transition-all rounded-full font-medium mt-4 flex items-center gap-2"
                    >
                        <LogOutIcon className="size-5" />
                        Logout
                    </button>
                ) : (
                    <button 
                        onClick={() => {
                            handleGetStarted();
                            setIsOpen(false);
                        }} 
                        className="px-8 py-3 bg-pink-600 hover:bg-pink-700 active:scale-95 transition-all rounded-full font-medium mt-4"
                    >
                        Get Started
                    </button>
                )}
            </div>
        </>
    );
}