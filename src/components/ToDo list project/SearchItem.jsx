import React from 'react'

const SearchItem = ({search,setSearch} ) => { 
  return (
    <form className='Search' onSubmit={(e) => e.preventDefault()}>
      <input
        placeholder='Enter searching task' 
        type="text"
        onChange={(e) => setSearch(e.target.value)}
      />
    </form>
  )
}

export default SearchItem