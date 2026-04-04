// import React from 'react';
// import { Link } from 'react-router-dom';
// import { ArrowLeftIcon } from 'lucide-react';
// import { motion } from 'framer-motion';

// const Login = () => {
//     const [state, setState] = React.useState("login");
//     const [formData, setFormData] = React.useState({
//         name: '',
//         email: '',
//         password: ''
//     });

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({ ...prev, [name]: value }));
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         console.log('Form submitted:', formData);
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center px-4 py-12">
//             {/* Background effects */}
//             <div className='fixed inset-0 -z-1 pointer-events-none'>
//                 <div className='absolute left-1/2 top-20 -translate-x-1/2 w-245 h-115 bg-linear-to-tr from-indigo-800/35 to-transparent rounded-full blur-3xl' />
//                 <div className='absolute right-12 bottom-10 w-105 h-55 bg-linear-to-bl from-indigo-700/35 to-transparent rounded-full blur-2xl' />
//             </div>

//             <motion.div 
//                 className="w-full max-w-sm sm:max-w-md"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5 }}
//             >
//                 {/* Back button */}
//                 <Link 
//                     to="/" 
//                     className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white mb-8"
//                 >
//                     <ArrowLeftIcon className="size-4" />
//                     Back to Home
//                 </Link>

//                 <form
//                     onSubmit={handleSubmit}
//                     className="w-full text-center bg-white/6 border border-white/10 rounded-2xl px-6 sm:px-8 py-8">
//                     <h1 className="text-white text-3xl mt-4 font-medium">
//                         {state === "login" ? "Login" : "Sign up"}
//                     </h1>

//                     <p className="text-gray-400 text-sm mt-2">Please {state === "login" ? "sign in" : "sign up"} to continue</p>

//                     {state !== "login" && (
//                         <div className="flex items-center mt-6 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
//                             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white/60" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <circle cx="12" cy="8" r="5" /> <path d="M20 21a8 8 0 0 0-16 0" /> </svg>
//                             <input type="text" name="name" placeholder="Name" className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none " value={formData.name} onChange={handleChange} required />
//                         </div>
//                     )}

//                     <div className="flex items-center w-full mt-4 bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
//                         <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white/75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" /> </svg>
//                         <input type="email" name="email" placeholder="Email id" className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none " value={formData.email} onChange={handleChange} required />
//                     </div>

//                     <div className=" flex items-center mt-4 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
//                         <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white/75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" /> </svg>
//                         <input type="password" name="password" placeholder="Password" className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none" value={formData.password} onChange={handleChange} required />
//                     </div>

//                     <div className="mt-4 text-left">
//                         <button type="button" className="text-sm text-indigo-400 hover:underline">
//                             Forget password?
//                         </button>
//                     </div>

//                     <button type="submit" className="mt-2 w-full h-11 rounded-full text-white bg-indigo-600 hover:bg-indigo-500 transition " >
//                         {state === "login" ? "Login" : "Sign up"}
//                     </button>

//                     <p className="text-gray-400 text-sm mt-3 mb-8" >
//                         {state === "login" ? "Don't have an account?" : "Already have an account?"}
//                         <span 
//                             onClick={() => setState(prev => prev === "login" ? "register" : "login")} 
//                             className="text-indigo-400 hover:underline ml-1 cursor-pointer"
//                         >
//                             click here
//                         </span>
//                     </p>
//                 </form>
//             </motion.div>
//         </div>
//     );
// };

// export default Login;



import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeftIcon } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { API_URL } from "../config/api";

const Login = () => {
  const [state, setState] = React.useState("login");

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url =
        state === "login"
          ? `${API_URL}/auth/login`
          : `${API_URL}/auth/register`;

      const response = await axios.post(url, formData);

      // Save token
      localStorage.setItem("token", response.data.token);

      alert(state === "login" ? "Login successful" : "Registration successful");

      // Redirect to generate page
      navigate("/generate");

    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* Background effects */}
      <div className="fixed inset-0 -z-1 pointer-events-none">
        <div className="absolute left-1/2 top-20 -translate-x-1/2 w-245 h-115 bg-linear-to-tr from-indigo-800/35 to-transparent rounded-full blur-3xl" />
        <div className="absolute right-12 bottom-10 w-105 h-55 bg-linear-to-bl from-indigo-700/35 to-transparent rounded-full blur-2xl" />
      </div>

      <motion.div
        className="w-full max-w-sm sm:max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Back button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white mb-8"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Home
        </Link>

        <form
          onSubmit={handleSubmit}
          className="w-full text-center bg-white/6 border border-white/10 rounded-2xl px-6 sm:px-8 py-8"
        >
          <h1 className="text-white text-3xl mt-4 font-medium">
            {state === "login" ? "Login" : "Sign up"}
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Please {state === "login" ? "sign in" : "sign up"} to continue
          </p>

          {/* Name field (Register only) */}
          {state !== "login" && (
            <div className="flex items-center mt-6 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
              <input
                type="text"
                name="name"
                placeholder="Name"
                className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          {/* Email */}
          <div className="flex items-center w-full mt-4 bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
            <input
              type="email"
              name="email"
              placeholder="Email id"
              className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="flex items-center mt-4 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Forget password */}
          <div className="mt-4 text-left">
            <button
              type="button"
              className="text-sm text-indigo-400 hover:underline"
            >
              Forget password?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-4 w-full h-11 rounded-full text-white bg-indigo-600 hover:bg-indigo-500 transition"
          >
            {state === "login" ? "Login" : "Sign up"}
          </button>

          {/* Switch */}
          <p className="text-gray-400 text-sm mt-3 mb-2">
            {state === "login"
              ? "Don't have an account?"
              : "Already have an account?"}
            <span
              onClick={() =>
                setState((prev) => (prev === "login" ? "register" : "login"))
              }
              className="text-indigo-400 hover:underline ml-1 cursor-pointer"
            >
              click here
            </span>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
