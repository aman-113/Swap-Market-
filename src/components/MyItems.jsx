import React, { useState, useEffect, useContext } from 'react';
import Item from './Item';
import user_context from '../context/user_context';
import Not_found from './Not_found';

const MyItems = () => {
    const [myItem, setMyItem] = useState([]);
    const { user } = useContext(user_context);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const res = await fetch(`http://localhost:3000/getAllItem/${user.id}`);
                if (res.ok) {
                    const items = await res.json();
                    setMyItem(items);
                } else {
                    console.error("Failed to fetch items");
                }
            } catch (error) {
                console.error("Error fetching items:", error);
            }
        };

        if (user?.id) {
            fetchItems();
        }
    }, [user]);

    return (
        <>
            <div style={{width: '70%', margin: 'auto'}}>
                <h3 style={{textAlign: 'center', margin: '20px'}}>Your Items</h3>
                {myItem.length > 0 ? (
                    myItem.map((item, index) => (
                        <Item key={index} item={item} />
                    ))
                ) : (
                    <Not_found message={"No items found."} />
                )}
            </div>

        </>
    );
};

export default MyItems;
