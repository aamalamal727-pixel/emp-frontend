import React from 'react'
import { Container, Navbar } from 'react-bootstrap'

function Header() {
  return (
    <div>
      <Navbar className="bg-primary">
        <Container>
          <Navbar.Brand href="#home" className='fw-bold text-white'>
            <img
              alt=""
              src="https://cdn-icons-gif.flaticon.com/17204/17204067.gif"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{" "}
            Employee-System
          </Navbar.Brand>
        </Container>
      </Navbar>
    </div>
    
  )
}

export default Header
