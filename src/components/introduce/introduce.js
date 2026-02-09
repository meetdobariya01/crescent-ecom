import React from "react";
import { Carousel } from "react-bootstrap";
import { motion } from "framer-motion";
import './introduce.css'

const slides = [
  {
    title: "13 inch iPad Pro with Nano-Texture Glass: Apple M5 Chip",
    subtitle: "Introducing",
    desc: "iPad delivers powerful performance, stunning display, and seamless everyday productivity.",
    points: [
      "Stunning Retina display offers vibrant colors and sharp visual clarity",
      "Fast performance ensures smooth multitasking for work, creativity, entertainment daily",
      "Long battery life supports all day usage without frequent charging",
    ],
    image: "./images/ipad-11pro.webp",
  },
  {
    title: "14-inch MacBook Pro: Apple M5 chip",
    subtitle: "Introducing",
    desc: "MacBook Pro delivers performance, stunning display, and professional level power.",
    points: [
      "Powered by Apple silicon for blazing fast speed efficiency workflows",
      "Liquid Retina XDR display offers incredible brightness contrast accuracy details",
      "Built for creators developers with long battery life portability anywhere",
    ],
    image: "./images/macbookpro-14.webp",
  },
];
const Introduce = () => {
  return (
    <div>
         <section className="product-hero">
      <Carousel indicatorss controls={false} interval={6000}>
        {slides.map((item, i) => (
          <Carousel.Item key={i}>
            <div className="hero-slide">
              {/* Image */}
              <motion.div
                className="hero-image"
                initial={{ x: -60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <img src={item.image} alt={item.title} />
              </motion.div>

              {/* Content */}
              <motion.div
                className="hero-content"
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <span className="subtitle">{item.subtitle}</span>
                <h1>{item.title}</h1>
                <p className="desc">{item.desc}</p>

                <ul>
                  {item.points.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="shop-btn"
                >
                  Shop Now →
                </motion.button>
              </motion.div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
    </div>
  )
}

export default Introduce;
