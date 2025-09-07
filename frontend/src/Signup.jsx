import React, { useState, useContext } from "react";
import "./Signup.css";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import api from "../utils/axiosInstance";
import { UserContext } from "./context/userContext";
import toast from 'react-hot-toast';


function Signup() {
    const navigate = useNavigate();
    const { updateUser } = useContext(UserContext);
    const [isRightPanelActive, setIsRightPanelActive] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');


    const fetchDashboard = async () => {
    const token = localStorage.getItem('token');
  
    try {
      const res = await api.get('http://localhost:5001/dashboard');
      console.log(res.data);
    } catch (err) {
      console.error('Access denied:', err);
    }
  };

    const signup= async ()=>{


   try {
    const response = await api.post('/auth/signup', {name,email,password});
    toast.success('Signup successful! Please login.');
    console.log('Signup successful:', response.data);
     updateUser(response.data.user);
    // toast.success("Signup successful pls login to continue");

    setEmail('');
    setName('');
    setPassword('');

  } catch (error) {
    console.error('Signup error:', error.response?.data || error.message);
    setErrorMessage(error.response?.data?.message || 'Signup failed');
    // toast.warning("Signup Failed");
  

   }


}

  const signin= async ()=>{
  

   try {
    const response = await api.post('/auth/signin', {email,password});

    console.log('Signin successful:', response.data);
    updateUser(response.data.user);
    // toast.success("Login successful");

    // setEmail('');
    // setPassword('');

    navigate('/dashboard');
    localStorage.setItem('token', response.data.token);
    fetchDashboard();

  } catch (error) {
    console.error('Signin error:', error.response?.data || error.message);
     toast.error('Something went wrong.');
    setErrorMessage(error.response?.data?.message || 'Signup failed');
    // toast.error("Login unsuccessful");
  

   }


}

  return (
    <div className="signup-wrapper">
    <div>
      
      <div
        className={`container ${isRightPanelActive ? "right-panel-active" : ""}`}
        id="container"
      >
        {/* Sign Up Form */}
        <div className="form-container sign-up-container">
          <form action="#">
            <h1>Create Account</h1>
            <div className="social-container">
              <a href="#" className="social">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social">
                <i className="fab fa-google-plus-g"></i>
              </a>
              <a href="#" className="social">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
            <span>or use your email for registration</span>
            <input type="text" placeholder="Name" onChange={(e)=>setName(e.target.value)} value={name}/>
            <input type="email" placeholder="Email"  onChange={(e)=>setEmail(e.target.value)} value={email}/>
            <input type="password" placeholder="Password"  onChange={(e)=>setPassword(e.target.value)} value={password}/>
            <button onClick={signup}>Sign Up</button>
          </form>
        </div>

        {/* Sign In Form */}
        <div className="form-container sign-in-container">
          <form action="#">
            <h1>Sign in</h1>
            <div className="social-container">
              <a href="#" className="social">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social">
                <i className="fab fa-google-plus-g"></i>
              </a>
              <a href="#" className="social">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
            <span>or use your account</span>
            <input type="email" placeholder="Email"  onChange={(e)=>setEmail(e.target.value)} value={email}/>
            <input type="password" placeholder="Password"   onChange={(e)=>setPassword(e.target.value)} value={password}/>
            <a href="#">Forgot your password?</a>
            <button onClick={signin}>Sign In</button>
          </form>
        </div>

        {/* Overlay */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Welcome Back!</h1>
              <p>
                To keep connected with us please login with your personal info
              </p>
              <button
                className="ghost"
                id="signIn"
                onClick={() => setIsRightPanelActive(false)}
              >
                Sign In
              </button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>Hello, Friend!</h1>
              <p>
                Enter your personal details and start your journey with us
              </p>
              <button
                className="ghost"
                id="signUp"
                onClick={() => setIsRightPanelActive(true)}
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      
    </div>
    </div>
  );
}

export default Signup;
