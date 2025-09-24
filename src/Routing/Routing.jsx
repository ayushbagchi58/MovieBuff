import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import Header from '../Layouts/Header'
import BlogDetails from '../Pages/BlogDetails'
import Error404 from '../Pages/Error404'
import CreateBlog from '../Pages/CreateBlog'
import UpdateBlogs from '../Pages/UpdateBlogs'
import About from '../Pages/About'


const Routing = ({ searchTerm, setSearchTerm }) => {
  return (
    <div>
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      <Routes>
        <Route path='/' element={<Home  searchTerm={searchTerm}/>}/>
        <Route path='/blog/:id' element={<BlogDetails/>}/>
        <Route path='*' element={<Error404/>}/>
        <Route path='/createblog' element={<CreateBlog/>}/>
        <Route path='/update/:id' element={<UpdateBlogs/>}/>
        <Route path='/about-page' element={<About/>}/>
      </Routes>
    </div>
  )
}

export default Routing
