import React, { useContext } from 'react';
import deleteicon from "/delete.svg";
import { useNavigate } from 'react-router-dom';
import target_context from '../context/targetItem';
import user_context from '../context/user_context';

const ViewOfCardItem = ({ item ,onDelete}) => {
    const navigate = useNavigate();
    const { user } = useContext(user_context);
    const { targetItem, settargetItem } = useContext(target_context);

    const handleDetailClick = (item) => {
        navigate(`/viewItem/${item.id}`);
    };

    const handleSwapClick = (item) => {
        settargetItem(item);
        navigate(`/swapItem/${item.id}`);
    };

    const handleDelete = async (itemId) => {
        const res = await fetch(`http://localhost:3000/delete/cardItem/${itemId}/${user.id}`,{
            method: 'DELETE'
        })

        if (res.ok) {
            onDelete(itemId)
        }
    }

    return (
        <div className="card">
            <div className="card-img" style={{ backgroundImage: `URL(${item.img_src})` }}>
            <img src={deleteicon} alt="Delete" className="dicon" onClick={()=>handleDelete(item.id)} />
            </div>
            <div className="card-content">
                <h3>{item.title}</h3>
                <p>{item.descri}</p>
                <div className="button-container">
                    <button className="button-6" onClick={() => handleDetailClick(item)}>View</button>
                    <button className="button-6" onClick={() => handleSwapClick(item)}>Swap with</button>
                </div>
            </div>
        </div>
    );
};

export default ViewOfCardItem;
