import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { FormControl } from 'react-bootstrap';
import "../Styles/features.css"
import { useState } from 'react';
import Slider from '../Components/Slider';

const Header = ({searchTerm, setSearchTerm}) => {
    
  return (
    <div>
        <Navbar expand="lg" className="custom-navbar">
      <Container>
        <Navbar.Brand href="#home">MovieBuff</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/createblog">Add Blog</Nav.Link>
            <Nav.Link as={Link} to="/about-page">About</Nav.Link>
          </Nav>
           <Form className="d-flex" onSubmit={(event) => event.preventDefault()}>
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              value={searchTerm}
              onChange={(event)=>setSearchTerm(event.target.value)}
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>

    
    </div>
  )
}

export default Header
