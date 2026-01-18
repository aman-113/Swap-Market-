import React from 'react'
import "./Item.css"
import { useNavigate } from 'react-router-dom'

function Item({item}) {
  const navigate = useNavigate()

  const handleItemClick = ()=>{
    navigate(`/viewItem/${item.id}`)
  }

  return (
    <>
        <div className="item-cont" onClick={handleItemClick}>
            <div className="item-img" style={{backgroundImage:`URL(${item.img_src})`}}></div>
            <div className="item-text">
                <h3>{item.title}</h3>
                <p>{item.descri}</p>
                <h2>{`₹${item.price}`}</h2>
            </div>
        </div>
    </>
  )
}

export default Item