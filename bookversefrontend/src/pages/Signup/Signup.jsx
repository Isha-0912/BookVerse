import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "./Signup.css";
import axios from "axios";

function Signup(){
    const[name, setName] = useState('');
    const[email, setEmail] = useState('');
    const[password, setPassword] = useState('');
    const[confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Step 1");

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    console.log("Step 2");

    try {
        console.log("Step 3");

        const response = await axios.post(
            "http://localhost:8080/api/auth/signup",
            {
                name,
                email,
                password,
                confirmPassword
            }
        );

        console.log("Step 4");
        console.log(response.data);
        alert("Signup successful!");
        navigate("/login");

    } catch (error) {
        console.log("Step 5");
        console.error(error);
        alert("Signup failed!");
    }
};
  return (
    <div className="signup-page">
        <div className="signup-container">
            <h1> Sign Up</h1>
            <form onSubmit={handleSubmit}>
                <label>Name</label>
                <input type="text" placeholder='Enter your name' value={name} onChange={e => setName(e.target.value)} />
                <label>Email</label>
                <input type="text" placeholder='Enter your email' value={email} onChange={e => setEmail(e.target.value)} />
                <label>Password</label>
                <input type="password" placeholder='Enter your password' value={password} onChange={e => setPassword(e.target.value)} />
                <label>Confirm Password</label>
                <input type="password" placeholder='Confirm your password' value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                <button type="submit">Sign Up</button>
                <p>Already have an account? <Link to="/login">Login</Link></p>
            </form>
        </div>
    </div>
  )
}

export default Signup;
