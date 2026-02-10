import React from 'react'

const Footer = () => {
  const today=new Date();
  return (
    <footer className='Footer'>
      <p>Berlin Softinc &copy;{today.getFullYear()} all rights reserved</p>
    </footer>
  )
}

export default Footer