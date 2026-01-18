import React, { useRef, useState } from 'react'
import "./Store.css"
import ItemCard from './ItemCard'
import { useEffect, useContext } from 'react'
import item_context from '../context/items_context'
import Not_found from './Not_found'

function Store() {
  const { items, setItems } = useContext(item_context)

  useEffect(() => {
    const fetchData = async () => {
      try {
        let res = await fetch('http://localhost:3000/getItems');
        if (res.status === 200) {
          const data = await res.json();
          setItems(data.item_detail);
          console.log(items)
        } else {
          alert("Please refresh the page");
        }
      } catch (error) {
        console.error("Error fetching items:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>  
    { items.length > 0 ? (
      <div className='store-cont'>
        {items.map((item) => {
          return <ItemCard key={item.id} item={item} />;
        })}
      </div>) : (
        <Not_found message={"There is no item found"}/>
      )
    }
    </>
  )
}

export default Store