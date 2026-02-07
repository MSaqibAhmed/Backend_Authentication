import axios from "axios";
import React from "react";  
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate=useNavigate();
    const [formData,setFormData]=useState({
        email:"",
        password:""
    })
    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
    };
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post("http://localhost:9027/auth/Login",formData);
            localStorage.setItem("userId", res.data.user._id);
            alert("Login Successful");         
            navigate("/Profile")
        }catch(err){
            console.log("Login Failed",err);
        }
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Login Account
        </h2>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        </div>
        <button type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
          Login
        </button>
        <p className="text-center text-gray-600 text-sm mt-4">
          Don’t have an account?
          <span className="text-blue-600 cursor-pointer ml-1">
           <Link to="/Register">Register</Link>
          </span>
        </p>

      </form>
    </div>
  );
}
