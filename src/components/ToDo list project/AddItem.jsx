import React, { useRef } from 'react'
import { FaPlus } from 'react-icons/fa'

const AddItem = ({newItem , setNewItem , handleSubmit}) => {
const inputRef = useRef();
  return (
    <form className='AddForm' onSubmit={(e)=>handleSubmit(e)}>
       
        <input 
          type="text" 
          ref={inputRef}
          autoFocus 
          required 
          placeholder='Enter the task'
          value={newItem}
          onChange= {(e) => setNewItem(e.target.value)}
        />
        <button type='submit' onClick={()=>inputRef.current.focus()} ><FaPlus/></button>
    </form>
  )
}

export default AddItem