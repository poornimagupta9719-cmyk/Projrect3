import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Signup = () => {
  const [userName, setUserName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault(); // ❗ prevents page reload

    try {
      const res = await axios.post(
        "http://localhost:5000/api/signup",
        {
          userName,
          emailId,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log(res.data);
      alert("Signup successful!");
      navigate("/home");
    } catch (err) {
      console.error(err.message);
      alert("Signup failed");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-400 via-pink-300 to-pink-200 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-lg p-10 rounded-2xl shadow-2xl flex flex-col gap-5 w-[380px]"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Create Account
        </h1>

        <input
          onChange={(e) => setUserName(e.target.value)}
          type="text"
          placeholder="Username"
          value={userName}
          className="p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-pink-400 transition"
        />

        <input
          onChange={(e) => setEmailId(e.target.value)}
          type="email"
          placeholder="Email"
          value={emailId}
          className="p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-pink-400 transition"
        />

        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          value={password}
          className="p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-pink-400 transition"
        />

        <button
          type="submit"
          className="bg-pink-500 text-white p-3 rounded-lg font-semibold hover:bg-pink-600 active:scale-95 transition-all duration-200 shadow-md"
        >
          Sign Up
        </button>

        <p className="text-sm text-center text-gray-600">
          Already have an account?
          <span onClick={()=>{
            navigate('/login')
          }} className="text-pink-500 cursor-pointer hover:underline ml-1">
            Login
          </span>
        </p>
      </form>
    </div>  
  );
};

export default Signup;
