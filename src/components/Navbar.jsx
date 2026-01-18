import { React, useContext, useState, useRef } from 'react';
import { Navigate, NavLink } from 'react-router-dom';
import './Navbar.css';
import user_context from '../context/user_context';
import cross from "/cross.svg"
import { useNavigate } from 'react-router-dom';
import plusSvg from "/plus.svg"
import searchSvg from "/search.svg"
import cardsvg from "/card.svg"
import search_context from '../context/searchRef';
import profile from "/profile.svg"
import item from "/item.svg"
import swap from "/swap.svg"
import request from "/request.svg"
import { set } from 'mongoose';


const Navbar = () => {
  const { user, setuser } = useContext(user_context);
  const [isactive, setIsactive] = useState(false)
  const [searAutoFull, setSearchAutoFill] = useState([])
  const navigator = useNavigate()
  const { searchRef } = useContext(search_context)

  const activeLinkStyle = ({ isActive }) =>
    isActive ? { color: '#61dafb', borderBlockEnd: '4px solid #61dafb', height: '100%' } : {};


  const handleSearch = async (e) => {
    const query = searchRef.current.value
    if (query == "") {
      setSearchAutoFill([])

    } else {
      let res = await fetch(`http://localhost:3000/search/${query}`)
      if (res.ok) {
        res = await res.json()
        setSearchAutoFill(res)
      }
    }
  }


  const handleKeyPress = (e) => {
    if (e.code == "Enter") {
      const title = searchRef.current.value
      setSearchAutoFill([])
      navigator(`/search/${title}`)
    }
  }

  const handleCardClick = () => {
    navigator("/card")
  }

  const handleSelect = (title) => {
    searchRef.current.value = title
    setSearchAutoFill([])
    navigator(`/search/${title}`)
  }

  const handleLogOut = () => {
    setuser({ user: null })
    setIsactive(!isactive)
    navigator("/")
  }

  return (
    <>
      <nav className="navbar">
        <ul className="nav-links">
          <h1 className="logo">SwapMarket</h1>
          <NavLink to="/" style={activeLinkStyle}>
            <li>Home</li>
          </NavLink>
          <NavLink to="/store" style={activeLinkStyle}>
            <li>Store</li>
          </NavLink>
          <NavLink to="/about" style={activeLinkStyle}>
            <li>About</li>
          </NavLink>
          <NavLink to="/contact" style={activeLinkStyle}>
            <li>Contact</li>
          </NavLink>
        </ul>

        {user.user === null ? (
          <div className="buttons">
            <NavLink to="/login">
              <button className="button-6n">Login</button>
            </NavLink>
            <NavLink to="/signup">
              <button className="button-6n">SignUp</button>
            </NavLink>
          </div>
        ) : (
          <>
            <div className="psec" onClick={() => { setIsactive(!isactive) }}>
              <p style={{ color: 'white', paddingTop: '15px' }}>{user.name}</p>
              <img src={user.profile_image} alt={user.name} className="npimg" />
            </div>

            <div className={`userProfile ${isactive && "showSlider"}`}>
              <div className="icross" style={{ backgroundImage: `URL(${cross})` }} onClick={() => { setIsactive(!isactive) }} ></div>
              <div className="pimg" style={{ backgroundImage: `URL(${user.profile_image})`, marginTop: '20px' }}></div>
              <p>{user.name}</p>
              <div className="option" onClick={() => { navigator("/profile") }}> <img src={profile} alt="" className='oicon' /> Profile</div>
              <div className="option" onClick={() => { navigator("/userItems") }}> <img src={item} alt="" className='oicon' /> Your Items</div>
              <div className="option" onClick={() => { navigator("/card") }}> <img src={cardsvg} alt="" className='oicon' /> Card</div>
              <div className="option"> <img src={swap} alt="" className='oicon' /> Swaps</div>
              <div className="option" onClick={() => navigator("/swap/request")} > <img src={request} alt="" className='oicon' /> Swap Request</div>
              <div className="option" style={{ color: "red" }} onClick={handleLogOut}>Log Out</div>
              <div className='add-to-sell'>
                <img src={plusSvg} alt="Add item" className='additem' onClick={() => { navigator("/addItem") }} />Sell
              </div>
            </div>
          </>
        )}
      </nav>
      <div className='sheader'>
        <img src={searchSvg} className='icon' />
        <input type="search" name="" id="isearch" placeholder='Search items' autoComplete="off" onChange={handleSearch} ref={searchRef} onKeyDown={handleKeyPress} />
        <img src={cardsvg} alt="" className='icon' onClick={handleCardClick} />
        {searAutoFull.length > 0 && (<div className="search-auto-fill">
          {searAutoFull.map((title, index) => (
            <div key={index} onClick={() => handleSelect(title.title)} className="search-item">
              {title.title}
            </div>
          ))}
        </div>)}
      </div>
    </>
  );
};

export default Navbar;
