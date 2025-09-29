import React from 'react'
import { FaLeaf, FaTrash } from "react-icons/fa";
export const LineList = ({item,handleStatus,handleDelete}) => {
  return (
    <li className='item' key={item.id}>
          <input
            type="checkbox"
            onChange={() => handleStatus(item.id)}
            checked={item.status}
          />
          <label 
          style={(item.status) ? {textDecoration:'line-through'}:null}
            onDoubleClick={() => handleStatus(item.id)}>{item.task}</label>
          <FaTrash 
            role="button"
            onClick={() => handleDelete(item.id)}
            tabIndex="0"  
            aria-label='delete icon'      
          />
        </li>
  )
}
