import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "../Styles/Features.css";
import baseUrl from "../API/Base_url";
import { endPoint } from "../API/End_point";
import "../Styles/features.css"

const UpdateBlogs = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState({
    title: "",
    author: "",
    release: "",
    content: "",
    poster: "",
  });

  useEffect(() => {
    axios
      .get(`${baseUrl}${endPoint}/${id}`)
      .then((res) => setBlog(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    axios
      .put(`${baseUrl}${endPoint}/${id}`, blog)
      .then(() => {
        Swal.fire({
          title: "🎬 Bollywood Alert!",
          text: "Blog updated successfully!",
          icon: "success",
          confirmButtonText: "Awesome!",
          confirmButtonColor: "#ff5733",
          background: "#1e1e1e",
          color: "#fff",
        });
      })
      .catch((err) => console.error("Update error:", err));
  };

  return (
    <div className="blg-container-wrap">
      <div className="blg-container">
        <h2 className="blg-title">Edit Blog</h2>

        <div className="form-group">
          <label className="form-label">Title:</label>
          <input
            type="text"
            name="title"
            value={blog.title}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Author:</label>
          <input
            type="text"
            name="author"
            value={blog.author}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Release:</label>
          <input
            type="text"
            name="release"
            value={blog.release}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Content:</label>
          <textarea
            name="content"
            rows="6"
            value={blog.content}
            onChange={handleChange}
            className="form-textarea"
            placeholder="At least 10 characters"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Poster URL:</label>
          <input
            type="url"
            name="poster"
            value={blog.poster}
            onChange={handleChange}
            className="form-input"
            placeholder="Valid URL"
          />
        </div>

        <div className="btn-group">
          <button onClick={handleUpdate} className="ed-btn">
            Edited
          </button>
          <Link to={`/blog/${id}`}>
            <button className="back-btn">Back to BlogDetails</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UpdateBlogs;
