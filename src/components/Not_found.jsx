import React from 'react'
import "./Not_found.css"


const Not_found = ({message}) => {
  return (
    <div className='Not_found_cont'>
        <h1 className='Not_found_text'>{message}</h1>
    </div>
  )
}

export default Not_found