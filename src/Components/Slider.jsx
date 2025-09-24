import React, { useEffect } from 'react';
import { Carousel } from 'react-bootstrap';
import "../Styles/features.css"
import AOS from 'aos';
import "aos/dist/aos.css";

const movies = [
  {
    title: 'Pathaan (2023)',
    image: "https://i.ytimg.com/vi/XMIeCzlouS8/maxresdefault.jpg",
    rating: 4.2
  },
  {
    title: 'Jawan (2023)',
    image: "https://i.ytimg.com/vi/COv52Qyctws/maxresdefault.jpg",
    rating: 4.7
  },
  {
    title: 'RRR (2022)',
    image: "https://i.ytimg.com/vi/GY4BgdUSpbE/maxresdefault.jpg",
    rating: 4.5
  }
];


const renderStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <>
      {'⭐️'.repeat(full)}
      {half && '⭐️'}
      {'☆'.repeat(empty)} ({rating.toFixed(1)}/5)
    </>
  );
};

function Slider() {
  useEffect(() => {
    AOS.init({ duration: 1000,once:false });
  }, []);
  return (
    <div className="container mt-5">
      <h2 className="carousel-heading text-center mb-4" data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">Bollywood Blockbusters</h2>
      <Carousel fade interval={2000} controls={false} indicators={false} pause={false} wrap={true} data-aos="fade-left"
     data-aos-anchor="#example-anchor"
     data-aos-offset="500"
     data-aos-duration="500">
        {movies.map((movie, index) => (
          <Carousel.Item key={index}>
            <img
              src={movie.image}
              alt={movie.title}
              className="d-block w-100"
              style={{ height: '500px', objectFit: 'cover' }}
            />
            <Carousel.Caption style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', borderRadius: '10px' }}>
              <h5>{movie.title}</h5>
              <p>{renderStars(movie.rating)}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default Slider;
