import React from 'react'
import PropTypes from 'prop-types'

export const Header = ({title = 'Your List'}) => {
  return (
    <header >
        <h1>{title}</h1>
    </header>
  )
}

export default Header