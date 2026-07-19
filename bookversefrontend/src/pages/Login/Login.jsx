import React,{useState} from 'react';
import "./Login.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import authService from "../../services/authService";

function Login(){
    const[email, setEmail] = useState('');
    const[password, setPassword] = useState('');
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
    e.preventDefault();

    try {

        const response = await authService.login({
        email,
        password
    });

        alert(response.message);

        navigate("/home");

    } catch (error) {

        if (error.response) {
            alert(error.response.data);
        } else {
            alert("Unable to connect to the server.");
        }

    }
};
  return (
    <div  className="login-container">
        <h1> Login To BookVerse </h1>
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Email</label>
                <input type="text" placeholder='Enter your email' value={email} onChange={e => setEmail(e.target.value)}/>
                <label htmlFor="password">Password</label>
                <input type="password" placeholder='Enter your password' value={password} onChange={e => setPassword(e.target.value)}/>
                <button type="submit">Login</button>
                <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
            </form>
        </div>
    </div>
  )
}
export default Login;
