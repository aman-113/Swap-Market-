import React from 'react';
import './Indroduction.css';
import easy_swap from "/public/easy_excahange.jpeg"
import wide_items from "/public/wide_range_of_items.jpeg"
import easy_communication from "/communicate.jpeg"
import user_context from '../context/user_context';
import { useContext, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';


const Introduction = () => {
    const { user } = useContext(user_context)
    const navigate = useNavigate()
    const handleGetStarted = () => {
        if (user.id) {
            navigate("/store")
        } else {
            navigate("/login")
        }
    }

    const requestNotificationPermission = () => {
        if (!("Notification" in window)) {
            alert("This browser does not support desktop notifications.");
        } else if (Notification.permission === "granted") {

            console.log("Notification permission already granted.");
        } else if (Notification.permission !== "denied") {

            Notification.requestPermission().then(permission => {
                if (permission === "granted") {
                    console.log("Notification permission granted.");
                } else {
                    console.log("Notification permission denied.");
                }
            });
        }
    };
    
    useEffect(() => {
        requestNotificationPermission();
    }, []);
    


    return (
        <>
            <header>
                <div class="banner">
                    <h1>Welcome to Swap Market</h1>
                    <p>Exchange your products, save the planet</p>
                    <button class="cta-button" onClick={handleGetStarted}>Get Started</button>
                </div>
            </header>

            <section class="how-it-works">
                <h2>How it Works</h2>
                <div class="steps">
                    <div class="step">
                        <img src={easy_swap} alt="Easy Swapping Process" style={{ width: '250px', height: '250px' }} />
                        <h3>Easy Swapping Process</h3>
                        <p>Just a few steps to list and swap products.</p>
                    </div>
                    <div class="step">
                        <img src={wide_items} alt="Wide Range of Products" style={{ width: '250px', height: '250px' }} />
                        <h3>Wide Range of Products</h3>
                        <p>Choose from electronics, books, clothes, and more.</p>
                    </div>
                    <div class="step">
                        <img src={easy_communication} alt="Community Driven" style={{ width: '250px', height: '250px' }} />
                        <h3>Community Driven</h3>
                        <p>Connect with others and build a sustainable community.</p>
                    </div>
                </div>
            </section>

            <footer>
                <p style={{ color: 'white' }}>&copy; 2025 Swap Market. All rights reserved.</p>
            </footer>
        </>
    );
};

export default Introduction;
