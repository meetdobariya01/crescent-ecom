import React from "react";
import Header from "../../components/header/header";
import Carousel from "../../components/carousel/carousel";
import Maincarousel from "../../components/carousel/carousel";
import Categories from "../../components/categories/categories";
import Introduce from "../../components/introduce/introduce";
import Featured from "../../components/featured-products/featured";

const Home = () => {
  return (
    <div>
      {/* Header */}
      <Header />

      {/* carousel */}
      <Maincarousel />

      {/* categories */}
      <Categories />

      {/* Intorduce */}
      <Introduce />

      {/* Featured Products*/}
      <Featured />
    </div>
  );
};

export default Home;
