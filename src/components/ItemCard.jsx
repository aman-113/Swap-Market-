import React from 'react';
import './ItemCard.css';
import { useNavigate } from 'react-router-dom';

const ItemCard = ({ item }) => {
  const navigate = useNavigate()

  const handle_click = (itemId) =>{
    navigate(`/viewItem/${itemId}`)
  }

  return (
    <div className="product-card" onClick={()=>{handle_click(item.id)}}>
      <div style={{ backgroundImage: `URL(${item.img_src})` }} className='img_part'></div>
      <div className="text_part">
        <h3>{item.title}</h3>
        <p style={{color:'rgb(97, 97, 97)'}}>{item.descri}</p>
        <p style={{ fontSize: '18px'}}>{`₹${item.price}`}</p>
      </div>
    </div>
  );
};

export default ItemCard;
