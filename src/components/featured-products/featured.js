import React, { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "./featured.css";

const products = [
  {
    title: "13-inch iPad Pro M5",
    price: "₹127,900",
    oldPrice: "₹129,900",
    image: "./images/ipad-11pro.webp",
    category: "new",
  },
  {
    title: "Apple Watch SE 3 Aluminium 44mm",
    price: "₹28,900",
    image: "./images/macbookpro-14.webp",
    category: "new",
  },
  {
    title: "Apple Watch Series 11 46mm",
    price: "₹49,900",
    image: "./images/ipad-11pro.webp",
    category: "offer",
  },
  {
    title: "Apple Watch SE 3 Aluminium 40mm",
    price: "₹25,900",
    image: "./images/macbookpro-14.webp",
    category: "essential",
  },
  {
    title: "Apple Watch Ultra 3 Titanium 49mm",
    price: "₹87,400",
    oldPrice: "₹89,900",
    image: "./images/ipad-11pro.webp",
    category: "premium",
  },
  {
    title: "Apple Watch SE 3 Aluminium 40mm",
    price: "₹25,900",
    image: "./images/macbookpro-14.webp",
    category: "essential",
  },
];
const Featured = () => {
  //   const [active, setActive] = useState("new");
  return (
    <div>
      <section className="featured-section">
        <Container>
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-4"
          >
            FEATURED PRODUCTS
          </motion.h2>

          {/* Tabs */}
          {/* <div className="tabs">
            {["new", "offer", "essential", "premium"].map((tab) => (
              <Button
                key={tab}
                className={active === tab ? "active" : ""}
                onClick={() => setActive(tab)}
              >
                {tab.replace(/^\w/, (c) => c.toUpperCase())}
              </Button>
            ))}
          </div> */}

          {/* Products */}
          <Row className="mt-5">
            {products
              .filter((p) => p.category)
              .map((product, index) => (
                <Col lg={2} md={4} sm={6} xs={12} key={index}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="product-card"
                  >
                    <img src={product.image} alt={product.title} />
                    <h6>{product.title}</h6>
                    <p>
                      <span className="price">{product.price}</span>
                      {product.oldPrice && (
                        <span className="old">{product.oldPrice}</span>
                      )}
                    </p>
                  </motion.div>
                </Col>
              ))}
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Featured;
