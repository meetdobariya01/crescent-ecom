import React from "react";
import { Carousel } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaApple } from "react-icons/fa";
import "./categories.css";

const categories = [
  {
    title: "iPhone",
    image: "./images/iphone.webp",
    dark: false,
  },
  {
    title: "Macbook",
    image: ".//images/macbook.webp",
    dark: true,
  },
  {
    title: "iPad",
    image: "./images/ipad.webp",
    dark: false,
  },
  {
    title: "Apple Watch",
    image: "./images/watch.webp",
    dark: true,
  },
    {
    title: "Airpods",
    image: "./images/airpods.webp",
    dark: false,
  },
  {
    title: "Tv & Homepod    ",
    image: "./images/tv-shop.webp",
    dark: true,
  },

];

const Categories = () => {
  return (
    <div>
      <section className="category-section">
        <div className="category-header">
          <span>Shop</span>
          <h2>By Category</h2>
        </div>

        <Carousel
          indicators={false}
          interval={10000}
          pause={false}
          prevIcon={
            <div className="custom-arrow left">
              <FaArrowLeft />
            </div>
          }
          nextIcon={
            <div className="custom-arrow right">
              <FaArrowRight />
            </div>
          }
        >
          {[0, 1].map((slide) => (
            <Carousel.Item key={slide}>
              <div className="category-row">
                {categories.slice(slide * 2, slide * 2 + 4).map((cat, i) => (
                  <motion.div
                    key={i}
                    className={`category-card ${cat.dark ? "dark" : ""}`}
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <div className="category-title">
                      <FaApple />
                      <span>{cat.title}</span>
                    </div>
                    <img src={cat.image} alt={cat.title} />
                  </motion.div>
                ))}
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </section>
    </div>
  );
};

export default Categories;
