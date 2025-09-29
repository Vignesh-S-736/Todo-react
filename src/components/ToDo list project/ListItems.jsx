import React from 'react'
import { LineList } from './LineList';

const ListItems = ({items,handleStatus,handleDelete}) => {
  return (
    <ul>
        {items.map((item) => (
        <LineList 
        key={item.id}
        item = {item} 
        handleStatus = {handleStatus} 
        handleDelete = {handleDelete}/>
      ))} 
    </ul>
  )
}

export default ListItems