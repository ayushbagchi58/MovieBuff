import React from "react";
import "../Styles/features.css"
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const WriteBlog = () => {
  useEffect(() => {
    AOS.init({ duration: 1000,once:false });
  }, []);
  return (
      <div className="write-page">
      <div className="write-container">
        <h1 data-aos="fade-down">Movie Buzz</h1>
        <h3  data-aos="fade-right">Lights, Camera, Drama – All That Glitters in Hindi Cinema</h3>
        <p className="write-para"  data-aos="fade-left">
          Dive into the glamorous world of Bollywood with the latest celebrity
          gossip, movie reviews, iconic throwbacks, and behind-the-scenes
          moments. Write a blog, this is your all-access pass to India's vibrant
          film industry.
        </p>
        <Link to="/createblog">
         <button className="write-blog" data-aos="flip-up">Write Blogs</button>
        </Link>
      </div>
    </div>
  );
};

export default WriteBlog;
