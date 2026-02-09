import React from "react";
import { Navbar, Nav, Form, FormControl, Offcanvas } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
import { motion } from "framer-motion";
import "./header.css";

const Header = () => {
  return (
    <div>
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="header-main"
      >
        <Navbar expand="lg" className="header-navbar">
          {/* Logo */}
          <Navbar.Brand as={NavLink} to="/" className="logo-wrap">
            <Navbar.Brand as={NavLink} to="/" className="logo-wrap">
              <img
                src="./images/logo.png"
                alt="Crescent Store"
                className="logo-img"
              />
            </Navbar.Brand>
          </Navbar.Brand>

          <Navbar.Toggle />

          <Navbar.Offcanvas placement="end">
            <Offcanvas.Header closeButton />
            <Offcanvas.Body>
              {/* Nav Links */}
              <Nav className="mx-auto nav-links">
                <NavLink to="/" className="nav-link">
                  Home
                </NavLink>
                <NavLink to="/shop" className="nav-link">
                  Shop
                </NavLink>
                <NavLink to="/categories" className="nav-link">
                  Categories
                </NavLink>
                <NavLink to="/contact" className="nav-link">
                  Contact
                </NavLink>
              </Nav>

              {/* Search */}
              <Form className="search-box">
                <FormControl type="search" placeholder="Search products..." />
              </Form>

              {/* Icons */}
              <div className="header-icons me-3">
                {/* <motion.div whileHover={{ scale: 1.2 }}>
                  <FaHeart />
                </motion.div> */}
                <motion.div whileHover={{ scale: 1.2 }}>
                  <FaShoppingCart />
                </motion.div>
                <motion.div whileHover={{ scale: 1.2 }}>
                  <FaUser />
                </motion.div>
              </div>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Navbar>
      </motion.div>
    </div>
  );
};

export default Header;
