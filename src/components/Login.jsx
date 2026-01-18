import React, { useContext } from 'react';
import "./Login.css";
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import user_context from '../context/user_context';
import socket from "../service/socketIoService.js"
import notification from '../service/notificationService.js';

const Login = () => {
    const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm();
    const { user, setuser } = useContext(user_context);
    const navigate = useNavigate();
 
    const handleSubmitForm = async (data) => {
        try {
            const res = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (res.status === 200) {
                const details = await res.json();
                socket.socket.emit("new:user:connect",{user_id: details.id})
                setuser(details);
                notification.getRequest(details.id)
                console.log(details.address)
                navigate('/');
            } else {
                const errorData = await res.json();
                setError("password", { type: "manual", message: errorData.message });
            }
        } catch (error) {
            console.error('Login error:', error);
            setError("password", { type: "manual", message: "An error occurred. Please try again later." });
        }
    };


    return (
        <div className="login-container">
            <div className="header">
                <p>Login</p>
            </div>
            <div className="login-form">
                <form onSubmit={handleSubmit(handleSubmitForm)} id='logForm'>
                    <div className="form-group">
                        <input
                            className={`form-input ${errors.user_name ? 'error-border' : ''}`}
                            placeholder="Enter your Username"
                            autoComplete='user_name'
                            {...register('user_name', {
                                required: { value: true, message: "Username is required" },
                                minLength: { value: 5, message: "Username must be at least 5 characters" }
                            })}
                        />
                        {errors.user_name && <p className="error-message">{errors.user_name.message}</p>}
                    </div>
                    <div className="form-group">
                        <input
                            className={`form-input ${errors.password ? 'error-border' : ''}`}
                            type="password"
                            autoComplete="current-password"
                            placeholder="Enter your Password"
                            {...register("password", {
                                required: { value: true, message: "Password is required" },
                                minLength: { value: 8, message: "Password must be at least 8 characters" }
                            })}
                        />
                        {errors.password && <p className="error-message">{errors.password.message}</p>}
                    </div>
                    <button type="submit" className="submit-button" disabled={isSubmitting}>
                        {isSubmitting ? "Logging in..." : "Login"}
                    </button>
                </form>
                <div className="footer">
                    <p>Create Account</p>
                    <Link to={"/signin"} className='button-7'>
                        <button>Sign Up</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
