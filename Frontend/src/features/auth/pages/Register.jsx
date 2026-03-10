import React from 'react'
import { useNavigate , Link } from 'react-router';
import {useAuth} from '../hooks/useAuth.js';

const Register = () => {
    const navigate = useNavigate();
    const { loading , handleRegister } = useAuth();
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    const handleSubmit =async (e) => {
        e.preventDefault();
        await handleRegister({ name, email, password });
        navigate("/");
    }  

    if(loading){
        return <p>Loading...</p>
    }
  return (
    <main>
        <div className="form-container">
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" name="name" id="name" placeholder='Enter the name' value={name} onChange={(e) => setName(e.target.value)}/>
                </div>
                
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" placeholder='Enter the email' value={email} onChange={(e) => setEmail(e.target.value)}/>
                </div>

                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" placeholder='Enter the password' value={password} onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <button type="submit" className='button primary-button'>Register</button>
            </form>

            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    </main>
  )
}

export default Register