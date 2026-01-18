import React, { useEffect, useContext, useState } from 'react';
import user_context from '../context/user_context';
import Not_found from './Not_found';
import { useNavigate } from 'react-router-dom';

const SwapRequest = () => {
    const { user } = useContext(user_context);
    const [requests, setRequest] = useState([]);
    const navigate = useNavigate()

    useEffect(() => {
        const getRequest = async () => {
            if (user && user.id) {
                try {
                    const res = await fetch(`http://localhost:3000/getAllRequest/${user.id}`);
                    const requests = await res.json();
                    setRequest(requests);
                } catch (error) {
                    console.error("Error fetching requests:", error);
                }

            } else {
                alert("User is not logged in");
                navigate("/login")
            }
        };

        getRequest();
    }, [user.id]);

    return (
        <div style={{ width: '40%', maxHeight: 'calc(100% - 100px)', margin: 'auto', marginTop: '5px' }}>
            {requests.length > 0 ? (
                requests.map((req, index) => (
                    <div key={index} style={{ width: '100%', height: '70px', border: 'solid 0.1px black', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                        {user.name !== req.req_by ? (
                            <>
                                <h2>Swap request for {req.req_on} from {req.req_by}</h2>
                                {req.accepted === 0 ? (
                                    <button className='button-6'>Accept</button>
                                ) : (
                                    <button className='button-6'>Reject</button>
                                )}
                            </>
                        ) : (
                            <>
                                <h2>You requested on {req.req_on}</h2>
                                {req.accepted === 0 ? (
                                    <button className='button-6'>Requested</button>
                                ) : (
                                    <button className='button-6'>Accepted</button>
                                )}
                            </>
                        )}
                    </div>
                ))
            ) : (
                <Not_found message={"No requests available."} />
            )}
        </div>
    );
};

export default SwapRequest;
