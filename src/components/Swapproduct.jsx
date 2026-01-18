import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import user_context from '../context/user_context';
import Item from './Item';
import target_context from "../context/targetItem.js"
import "./Swapproduct.css"
import { useNavigate } from 'react-router-dom';
import Not_found from './Not_found.jsx';
import socket from "../service/socketIoService.js"
import { use } from 'react';


const Swapproduct = () => {
    const { item_id } = useParams();
    const { user } = useContext(user_context);
    const [items, setitems] = useState([])
    const { targetItem, settargetItem } = useContext(target_context)
    const navigate = useNavigate()

    useEffect(() => {
        const fetch_swap_item = async () => {
            if (user && user.id) {
                let res = await fetch(`http://localhost:3000/getSwapItem/${user.id}/${item_id}`)
                res = await res.json()
                setitems(res)
            } else {
                alert("User is not logged in");
                navigate("/login")
            }
        };
        fetch_swap_item();
    }, [item_id, user]);

    const handleRequest = async (i) => {
        const res = await fetch(`http://localhost:3000/send/request/${user.id}/${targetItem.id}/${items[i].id}`)
        if (res.ok) {
            if (user.id == targetItem.user_id){
                socket.socket.emit("send:request",{title: `swap request from ${user.name}`,from: user.id, user_id: items[i].user_id})
            } else {
                socket.socket.emit("send:request",{title: `swap request from ${user.name}`,from: user.id, user_id: targetItem.user_id})
            }
            let copy_item = [...items]
            copy_item[i] = { ...copy_item[i], accepted: true }
            setitems(copy_item)
        } else {
            alert("operation failed")
        }
    }

    const handleCancelRequest = async (i,req_on,req_from)=>{
        const res = await fetch(`http://localhost:3000/delete/request/${req_from}/${req_on}`, {
            method: "DELETE"
        });
        if (res.ok) {
            let copy = [...items]
            copy[i] = {...copy[i],accepted: null}
            setitems(copy)
        } else{
            alert("operation failed")
        }
    }

    return (
        <>
            {items.length > 0 ? (
                <div className='store-cont'>
                    {items.map(( item,index) => {

                       return (<div style={{width:'100%',display:'flex',flexDirection: 'column',alignItems:'center',border: 'solid 1px black',borderRadius: '10px',marginTop: '5px'}}>
                            <Item key={index} item={item} />
                            {item.accepted == null ? (
                                <button onClick={() => handleRequest(index)} className='button-6' style={{width: '150px'}}>Swap Request</button>) : (
                                <button onClick={()=>{handleCancelRequest(index,item.id,targetItem.id)}} style={{width: '150px'}} className='button-6'>Requested</button>
                            )}
                        </div>)
                    })}
                </div>
            ) : (
                <div className='store-cont'>
                    <Not_found message={"There is no item match with swaping"} />
                </div>
            )}
            <div className='target-item-cont'>
                <div
                    className='img-cont'
                    style={{ backgroundImage: `URL(${targetItem.img_srcs ? targetItem.img_srcs[0] : targetItem.img_src})` }}
                >
                </div>
                <div className='title-cont'>
                    <p>{targetItem.title}</p>
                    <p>{targetItem.descri}</p>
                </div>
            </div>
        </>
    );
};


export default Swapproduct;
