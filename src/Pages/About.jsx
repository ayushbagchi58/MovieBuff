import React from 'react'
import "../Styles/features.css"
import AOS from 'aos'
import "aos/dist/aos.css";
import { useEffect } from 'react';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000,once:false });
  }, []);
  return (
     <div className="about-container" data-aos="flip-right">
      <div className="about-content">
        <h1>About MovieBuff</h1>
        <p>
          Welcome to <strong>MovieBuff</strong> – your ultimate destination for all things Bollywood!
          We bring you the latest movie reviews, celebrity gossip, behind-the-scenes scoops, and
          much more. Whether you’re a die-hard fan of Shah Rukh Khan, love the charm of old classics,
          or crave updates from B-town, we’ve got you covered!
        </p>
        <p>
          Our blog is curated by film enthusiasts who eat, sleep, and breathe Bollywood.
          From spicy trailers to nostalgic throwbacks – we keep the Bollywood beat alive every day!
        </p>
        <p className="highlight-text">
          🎬 Dive into the magic of movies with us. Because in Bollywood, every story has a song!
        </p>
      </div>
    </div>
  )
}

export default About
