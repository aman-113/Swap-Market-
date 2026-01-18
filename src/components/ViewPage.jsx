import React, { useState, useEffect, useRef, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ViewPage.css';
import user_context from '../context/user_context';
import target_context from '../context/targetItem';

const ViewPage = () => {
    const params = useParams();
    const [currItem, setCurrItem] = useState({});
    const [owner, setOwner] = useState({})
    const curr_img = useRef(0);
    const { user } = useContext(user_context);
    const navigate = useNavigate()
    const { targetItem, settargetItem } = useContext(target_context)


    useEffect(() => {
        const get_all_detail = async () => {
            try {
                const itemId = params.itemId;
                let res = await fetch(`http://localhost:3000/getItemByItemId/${itemId}`);

                if (res.ok) {
                    let curritem = await res.json();
                    if (curritem && curritem.item && curritem.item.length > 0) {
                        setCurrItem(curritem.item[0]);
                        const owner = await fetch(`http://localhost:3000/userDetail/${curritem.item[0].user_id}`)
                        let user = await owner.json()
                        setOwner(user)
                    }

                }

            } catch (error) {
                console.error("Error fetching item details:", error);
            }
        };

        get_all_detail();
    }, []);

    const handleImgClick = (index) => {
        curr_img.current = index;
        setCurrItem((prevItem) => ({
            ...prevItem
        }));
    };

    function formatDate(dateString) {
        const date = new Date(dateString);

        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        const day = date.getUTCDate();
        const month = monthNames[date.getUTCMonth()];
        const year = date.getUTCFullYear();
        return `${day} ${month} ${year}`;
    }
    const handle_add_to_card = async () => {
        if (user.id) {
            const res = await fetch(`http://localhost:3000/addToCard/${user.id}/${currItem.id}`)
            if (res.ok) {
                alert("item has been added to card")
            }
        } else {
            alert("login for this feature")
        }
    }

    const handleSwapClick = () => {
        settargetItem(currItem)
        navigate(`/swapItem/${currItem.id}`)
    }

    return (
        <>
            {(Object.keys(currItem).length > 0 && Object.keys(owner).length > 0) && (
                <div className="viewpage-container">
                    <div className="img-list-part">
                        {currItem.img_srcs && currItem.img_srcs.map((src, index) => (
                            <div
                                key={index}
                                className="small-img"
                                style={{ backgroundImage: `url(${src})`, border: index === curr_img.current ? "solid 1px blue" : "none" }}
                                onClick={() => handleImgClick(index)}
                            ></div>
                        ))}
                    </div>
                    <div className="img-part">
                        <div
                            className="large-img"
                            style={{ backgroundImage: `url(${currItem.img_srcs[curr_img.current]})` }}
                        ></div>
                    </div>
                    <div className="text-part">
                        <div className="product-detail">
                            <div style={{padding:"10px",display: 'flex',flexDirection:'column',gap:"10px",color:'black'}}>
                                <h2>{currItem.title}</h2>
                                <p style={{ width: "50%", lineHeight: "20px",paddingTop:"10px",color:'black' }}> <b>Description:</b> {currItem.descri}</p>
                                <p style={{fontSize: '20px', color: 'black'}}>Price: {`₹ ${currItem.price}`}</p>
                                <p style={{fontSize: '15px', color: 'black'}}>Buy at: {formatDate(currItem.buy_date)}</p>
                            </div>

                        </div>
                        <div className='owner-detail' >
                            <h2>Owner Details</h2>
                            <div style={{ display: "flex", alignItems: 'center', gap: "10px", color:'black',paddingLeft:'10px' }}>
                                <div style={{ backgroundImage: `URL(${owner.profile_image})`, width: "60px", height: "60px" }} className='pimg'></div>
                                <h3>{owner.name}</h3>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column',paddingLeft:'10px',color: 'black' }}>
                                <p style={{fontSize: '15px', color: 'black'}}>Age: {owner.age}</p>
                                <p style={{fontSize: '15px', color: 'black'}}>Phone number: {owner.phone}</p>
                                <p style={{fontSize: '15px', color: 'black'}}>Address: {owner.address}</p>
                            </div>
                        </div>
                        <div className="btn-cont">
                            <button className="button-6" onClick={handleSwapClick}>Swap with</button>
                            <button className="button-6" onClick={handle_add_to_card}>Add to Cart</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default ViewPage;

