import React, { useState } from "react";
import axios from "axios";
import baseUrl from "../API/Base_url";
import { endPoint } from "../API/End_point";
import Swal from "sweetalert2";
import "../Styles/features.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const CreateBlog = () => {
  useEffect(() => {
    AOS.init({ duration: 1000,once:false });
  }, []);
  const api = baseUrl + endPoint;

  const [blog, setBlog] = useState({
    title: "",
    author: "",
    release: "",
    content: "",
    poster: "",
  });

  const [error, setError] = useState({
    title: "",
    author: "",
    release: "",
    content: "",
    poster: "",
  });

  
  const validateField = (name, value) => {
    switch (name) {
      case "title":
        return value.trim().length < 7 ? "Minimum 7 characters required" : "";
      case "author":
        return value.trim().length < 3 ? "Minimum 3 characters required" : "";
      case "release":
        if (!value) return "Release Year is required";
        if (!/^\d{4}$/.test(value)) return "Enter a valid 4 digit year";
        return "";
      case "content":
        return value.trim().length < 10 ? "Minimum 10 characters required" : "";
      case "poster":
        return value.trim() === "" ? "Poster URL is required" : "";
      default:
        return "";
    }
  };

  
  const handleChange = (e) => {
    const { name, value } = e.target;

 
    setBlog((prev) => ({ ...prev, [name]: value }));

    const errMsg = validateField(name, value);
    setError((prev) => ({ ...prev, [name]: errMsg }));
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    Object.keys(blog).forEach((field) => {
      const errMsg = validateField(field, blog[field]);
      errors[field] = errMsg;
      if (errMsg) isValid = false;
    });

    setError(errors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      Swal.fire({
        title: "🎬 Bollywood Alert!",
        text: "Please fix the errors in the form before submitting.",
        icon: "error",
        confirmButtonText: "Awesome!",
        confirmButtonColor: "#ff5733",
        background: "#1e1e1e",
        color: "#fff",
      });
      return;
    }

    const data = { ...blog };

    axios
      .post(api, data)
      .then(() => {
        Swal.fire({
          title: "🎬 Bollywood Alert!",
          text: "Form submitted successfully!",
          icon: "success",
          confirmButtonText: "Awesome!",
          confirmButtonColor: "#ff5733",
          background: "#1e1e1e",
          color: "#fff",
        });

        setBlog({
          title: "",
          author: "",
          release: "",
          content: "",
          poster: "",
        });

        setError({
          title: "",
          author: "",
          release: "",
          content: "",
          poster: "",
        });
      })
      .catch(() => {
        Swal.fire({
          title: "Error!",
          text: "Something went wrong while submitting.",
          icon: "error",
          confirmButtonText: "OK",
          confirmButtonColor: "#ff5733",
          background: "#1e1e1e",
          color: "#fff",
        });
      });
  };

  return (
    <div className="create-blog-wrapper">
      <div className="form-container">
        <h2 data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">Create New Bollywood Blog</h2>
        <p data-aos="fade-left"
     data-aos-anchor="#example-anchor"
     data-aos-offset="500"
     data-aos-duration="500">🎥 Share Your Bollywood Story with the World 🌟</p>
        <form onSubmit={handleSubmit} data-aos="fade-up"
     data-aos-anchor-placement="top-bottom">
          <label htmlFor="title">Title</label>
          <input
            className="to"
            type="text"
            name="title"
            value={blog.title}
            onChange={handleChange}
            placeholder="At least 7 characters"
          />
          {error.title && <span className="error-text">{error.title}</span>}

          <label htmlFor="author">Author</label>
          <input
            className="to"
            type="text"
            name="author"
            value={blog.author}
            onChange={handleChange}
            placeholder="At least 3 characters"
          />
          {error.author && <span className="error-text">{error.author}</span>}

          <label htmlFor="release">Release Year</label>
          <input
           className="to"
            type="number"
            name="release"
            value={blog.release}
            onChange={handleChange}
            placeholder="4-digit year"
          />
          {error.release && <span className="error-text">{error.release}</span>}

          <label htmlFor="content">Content</label>
          <textarea
            className="to"
            name="content"
            rows="6"
            value={blog.content}
            onChange={handleChange}
            placeholder="At least 10 characters"
          />
          {error.content && <span className="error-text">{error.content}</span>}

          <label htmlFor="poster">Poster URL</label>
          <input
           className="to"
            type="url"
            name="poster"
            value={blog.poster}
            onChange={handleChange}
            placeholder="Valid URL"
          />
          {error.poster && <span className="error-text">{error.poster}</span>}

          <button type="submit" className="blog-btn">
            Submit Blog
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
