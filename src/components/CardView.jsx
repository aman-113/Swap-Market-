import React, { useState, useEffect, useContext } from 'react';
import './CardView.css';
import user_context from '../context/user_context';
import ViewOfCardItem from './viewOfCardItem';
import Not_found from "./Not_found.jsx"

const CardView = () => {
    const [cardItem, setCardItem] = useState([]); 
    const { user } = useContext(user_context);

    useEffect(() => {
        const fetch_items = async () => {
            const res = await fetch(`http://localhost:3000/getCardItem/${user.id}`);
            let items = await res.json();
            setCardItem(items);
        };

        fetch_items();
    }, [user.id]);

    const onDelete = (itemId) =>{
        setCardItem(cardItem.filter((item) => item.id !== itemId));
    }

    return (
        <>
            <div className="header">
                <p>Your Card</p>
            </div>
            <div className="card-container">
                {cardItem && cardItem.length > 0 ? (
                    cardItem.map((item, index) => (
                        <ViewOfCardItem key={index} item={item} onDelete={onDelete} />
                    ))
                ) : (
                    <Not_found message={"No items available"}/>
                )}
            </div>
        </>
    );
};

export default CardView;

