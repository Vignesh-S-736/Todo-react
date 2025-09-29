import React from 'react'

export const Footer = ({length}) => {
  return (
    <footer>
        <h1>{length} list {length <=1 ? 'item':'items'}</h1>
    </footer>
  )
}
