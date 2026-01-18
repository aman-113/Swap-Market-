import React, { useContext } from 'react';
import "./Signup.css";
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import user_context from '../context/user_context.js';
import socket from "../service/socketIoService.js"

const Signup = () => {
    const navigator = useNavigate();
    const { user, setuser } = useContext(user_context);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm();

    const handleSubmitForm = async (data) => {
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('gender', data.gender);
        formData.append('age', data.age);
        formData.append('user_name', data.user_name);
        formData.append("phone",data.phone)
        formData.append('password', data.password);
        formData.append('profile_image', data.profile_image[0]);
        formData.append('country',data.country)
        formData.append("state",data.state)
        formData.append("city",data.city)
        formData.append("pincode",data.pincode)
        formData.append("landmark",data.landmark)

        try {
            const res = await fetch('http://localhost:3000/signUp', {
                method: 'POST',
                body: formData,
            });

            if (res.ok) {
                const detail = await res.json();
                alert("User registered successfully!");
                setuser(detail);
                socket.socket.emit("new:user:connect",{user_id: detail.id})
                navigator("/");
            } else if (res.status === 409) {
                setError('user_name', { type: 'manual', message: "This username already exists" });
            } else {
                alert("Internal server error");
            }
        } catch (error) {
            console.error("Error during sign-up:", error);
            setError("general", { type: "manual", message: "An unexpected error occurred. Please try again." });
        }
    };

    return (
        <div className="signin-container">
            <div className="header">
                <p>Sign Up</p>
            </div>
            <div className="signin-form">
                <form onSubmit={handleSubmit(handleSubmitForm)}>
                    <div className="form-group">
                        <input
                            type="text"
                            className={`form-input ${errors.name ? 'error-border' : ''}`}
                            placeholder="Enter your Name"
                            {...register('name', { required: "Name is required" })}
                        />
                        {errors.name && <p className="error-message">{errors.name.message}</p>}
                    </div>

                    <div className="form-group">
                        <select
                            className={`form-input ${errors.gender ? 'error-border' : ''}`}
                            {...register('gender', { required: "Gender is required" })}
                        >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                        {errors.gender && <p className="error-message">{errors.gender.message}</p>}
                    </div>

                    <div className="form-group">
                        <input
                            className={`form-input ${errors.age ? 'error-border' : ''}`}
                            type="text"
                            placeholder="Enter your Age"
                            {...register('age', {
                                required: "Age is required",
                                min: { value: 10, message: "You must be at least 10 years old" },
                                max: { value: 100, message: "Please enter a valid age" }
                            })}
                        />
                        {errors.age && <p className="error-message">{errors.age.message}</p>}
                    </div>

                    <div className="form-group">
                        <input
                            className={`form-input ${errors.user_name ? 'error-border' : ''}`}
                            placeholder="Enter your Username"
                            {...register('user_name', {
                                required: "Username is required",
                                minLength: { value: 5, message: "Username must be at least 5 characters" }
                            })}
                        />
                        {errors.user_name && <p className="error-message">{errors.user_name.message}</p>}
                    </div>


                    <div className="form-group">
                        <input
                            className={`form-input ${errors.phone ? 'error-border' : ''}`}
                            type="text"
                            placeholder="Enter your Phone"
                            {...register("phone", {
                                required: "Phone is required",
                                maxLength: { value: 10, message: "Enter vailed phone number" },
                                minLength: {value: 10, message: "Enter vailed phone number"}
                            })}
                        />
                        {errors.phone && <p className="error-message">{errors.phone.message}</p>}
                    </div>

                    <div className="form-group">
                        <input
                            className={`form-input ${errors.country ? 'error-border' : ''}`}
                            type="text"
                            placeholder="Enter your Country"
                            {...register("country", {
                                required: "country is required",
                            })}
                        />
                        {errors.country && <p className="error-message">{errors.country.message}</p>}
                    </div>

                    <div className="form-group">
                        <input
                            className={`form-input ${errors.state ? 'error-border' : ''}`}
                            type="text"
                            placeholder="Enter your State"
                            {...register("state", {
                                required: "state is required",
                            })}
                        />
                        {errors.state && <p className="error-message">{errors.state.message}</p>}
                    </div>

                    <div className="form-group">
                        <input
                            className={`form-input ${errors.city ? 'error-border' : ''}`}
                            type="text"
                            placeholder="Enter your City"
                            {...register("city", {
                                required: "city is required",
                            })}
                        />
                        {errors.city && <p className="error-message">{errors.city.message}</p>}
                    </div>

                    <div className="form-group">
                        <input
                            className={`form-input ${errors.pincode ? 'error-border' : ''}`}
                            type="text"
                            placeholder="Enter your PinCode"
                            {...register("pincode", {
                                required: "pincode is required",
                            })}
                        />
                        {errors.city && <p className="error-message">{errors.pincode.message}</p>}
                    </div>

                    <div className="form-group">
                        <input
                            className={`form-input ${errors.landmark ? 'error-border' : ''}`}
                            type="text"
                            placeholder="Enter your Landmark"
                            {...register("landmark", {
                                required: "landmark is required",
                            })}
                        />
                        {errors.landmark && <p className="error-message">{errors.landmark.message}</p>}
                    </div>

                    <div className="form-group">
                        <input
                            className={`form-input ${errors.password ? 'error-border' : ''}`}
                            type="password"
                            placeholder="Enter your Password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: { value: 8, message: "Password must be at least 8 characters" }
                            })}
                        />
                        {errors.password && <p className="error-message">{errors.password.message}</p>}
                    </div>

                    <div className="form-group">
                        <input
                            type="file"
                            className={`form-input ${errors.profile_image ? 'error-border' : ''}`}
                            accept="image/*"
                            {...register('profile_image', { required: "Profile image is required" })}
                        />
                        {errors.profile_image && <p className="error-message">{errors.profile_image.message}</p>}
                    </div>

                    
                    <button type="submit" className="button-6s" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Sign Up"}
                    </button>
                    {errors.general && <p className="error-message">{errors.general.message}</p>}
                </form>
            </div>
        </div>
    );
};

export default Signup;
