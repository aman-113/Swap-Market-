import React from 'react';
import './UserProfile.css';
import user_context from '../context/user_context';
import { useContext } from 'react';

const UserProfile = () => {
    const { user } = useContext(user_context)
    console.log(user)
    return (
        <>
            <div style={{ width: "100%", height: "50px", backgroundColor: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <h2 style={{color: 'white'}}>User Profile</h2>
            </div>
            <div className="user-profile-container">

                <section className="basic-info">
                    <h2>Basic info</h2>
                    <p>Some info may be visible to other people using Google services.</p>

                    <div className="info-row">
                        <span>Profile picture</span>
                        <img className="profile-pic" src={user.profile_image} alt="Profile" />
                    </div>

                    <div className="info-row">
                        <span>Name</span>
                        <span>{user.name}</span>
                    </div>

                    <div className="info-row">
                        <span>Gender</span>
                        <span>{user.gender}</span>
                    </div>
                </section>

                <section className="contact-info">
                    <h2>Contact info</h2>

                    <div className="info-row">
                        <span>Email</span>
                        <div className="multi-line-info">
                            {user.user_name}
                        </div>
                    </div>

                    <div className="info-row">
                        <span>Phone</span>
                        <span>{user.phone}</span>
                    </div>
                </section>

                <section className="address-info">
                    <h2>Addresses</h2>
                    <div className="info-row">
                        <span>Address</span>
                        <span>{user.address}</span>
                    </div>
                </section>
            </div>
        </>
    );
};

export default UserProfile;
