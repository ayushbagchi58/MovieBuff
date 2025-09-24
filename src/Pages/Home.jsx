import React, { useEffect, useState } from "react";
import "../Styles/features.css";
import axios from "axios";
import baseUrl from "../API/Base_url";
import { endPoint } from "../API/End_point";
import { Dropdown, DropdownButton } from "react-bootstrap";
import { Link } from "react-router-dom";
import Slider from "../Components/Slider";
import WriteBlog from "./WriteBlog";
import AOS from "aos";
import "aos/dist/aos.css";
const Home = ({ searchTerm }) => {
  let api = baseUrl + endPoint;
  const [blogs, setBlogs] = useState([]);
  let getData = () => {
    axios
      .get(api)
      .then((res) => {
        console.log("axios responsed data", res.data);
        setBlogs(res.data);
      })
      .catch((err) => {
        console.log("axios error", err);
      });
  };
useEffect(() => {
    AOS.init({ duration: 1000,once:false });
  }, []);

  useEffect(() => {
    getData();
  }, []);

  let sortByAtoZ = () => {
    setBlogs([...blogs].sort((a, b) => a.title.localeCompare(b.title)));
  };
  let sortByZtoA = () => {
    setBlogs([...blogs].sort((a, b) => b.title.localeCompare(a.title)));
  };

let sortByYearNewtoOld = () => {
  setBlogs([...blogs].sort((a, b) => b.release - a.release));
};

let sortByYearOldtoNew = () => {
  setBlogs([...blogs].sort((a, b) => a.release - b.release));
};


  return (
    <div className="home-container">
      <Slider/>
      <div className="home-header">
        <h1 className="home-title">🎬 Welcome to the World of Hindi Cinema!</h1>
        <DropdownButton
          id="dropdown-basic-button"
          title="📂 Sort By"
          className="sort-dropdown"
        >
          <Dropdown.Item onClick={sortByAtoZ}>A to Z</Dropdown.Item>
          <Dropdown.Item onClick={sortByZtoA}>Z to A</Dropdown.Item>
          <Dropdown.Item onClick={sortByYearNewtoOld}>
            New to Old
          </Dropdown.Item>
          <Dropdown.Item onClick={sortByYearOldtoNew}>
            Old to New
          </Dropdown.Item>
        </DropdownButton>
      </div>

      <div className="blog-list" data-aos="flip-left">
        {
        blogs.filter((blog)=>
          searchTerm===""?true:blog.title.toLowerCase().includes(searchTerm.toLowerCase())
        ).map((blog) => (
          <div className="blog-card" key={blog.id}>
            <img className="blog-poster" src={blog.poster} alt={blog.title} />
            <h2 className="blog-title">{blog.title}</h2>
            <p className="blog-author">By {blog.author}</p>
            <p className="blog-year">Year: {blog.release}</p>
            <Link to={`/blog/${blog.id}`}>
               <button className="read-more-btn">Read more</button>
            </Link>
          </div>
        ))}
      </div>
      <WriteBlog/>
    </div>
  );
};

export default Home;
