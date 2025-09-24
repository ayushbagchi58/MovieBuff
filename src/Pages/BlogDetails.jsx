import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate, useParams } from "react-router-dom";
import baseUrl from "../API/Base_url";
import { endPoint } from "../API/End_point";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  let api = baseUrl + endPoint + "/" + id;
  const [blogs, setBlogs] = useState(0);
  useEffect(() => {
    axios
      .get(api)
      .then((res) => {
        console.log("axios responsed data", res.data);
        setBlogs(res.data);
      })
      .catch((err) => {
        console.log("axios error", err);
      });
  }, [id]);

  let handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      axios
        .delete(api)
        .then((res) => {
          Swal.fire({
            title: "🎬 Bollywood Alert!",
            text: "Blog is deleted permanently!",
            icon: "success",
            confirmButtonText: "Awesome!",
            confirmButtonColor: "#ff5733",
            background: "#1e1e1e",
            color: "#fff",
          });
          navigate("/");
        })
        .catch((err) => {
          console.log("Deleted error", err);
        });
    }
  };

  return (
    <div className="blog-details-container">
      <h1 className="blog-heading">Explore the Story Behind the Screen</h1>
      <h2 className="blog-subheading">
        In-depth look at the characters, themes, and impact of this Bollywood
        masterpiece.
      </h2>

      <div className="blog-visual">
        <img
          src={blogs.poster}
          alt={blogs.title}
          className="blog-poster-large"
          loading="lazy"
        />
      </div>

      <div className="blog-info">
        <h2 className="blog-title-highlight">{blogs.title}</h2>
        <p className="blog-author">By 🎬 {blogs.author}</p>
        <p className="blog-release">📅 Released: {blogs.release}</p>
        <p className="blog-content">{blogs.content}</p>

        <div className="blog-buttons">
          <Link to={`/update/${blogs.id}`}>
            <button className="update-btn">✏️ Update</button>
          </Link>
          <button className="delete-btn" onClick={handleDelete}>
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
