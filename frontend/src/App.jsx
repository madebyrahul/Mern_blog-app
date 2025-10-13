import React from 'react'
import { Routes, Route } from "react-router-dom"
import Home from './pages/Home'
import About from './pages/About'
import Blogs from './pages/Blogs'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import YourBlog from './pages/YourBlog'
import Comments from './pages/Comments'
import CreateBlog from './pages/CreateBlog'
import UpdateBlog from './pages/UpdateBlog'
import BlogView from './pages/BlogView'
import Footer from './components/Footer'
import SearchList from './pages/SearchList'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<>  <Navbar/> <Home /> <Footer/> </>} />
        <Route path="/about" element={<>  <Navbar/> <About /> <Footer/> </>} />
        <Route path="/search" element={<>  <Navbar/> <SearchList /> <Footer/> </>} />
        <Route path="/blogs" element={<>  <Navbar/> <Blogs /> <Footer/> </>} />
        <Route path="/login" element={<>  <Navbar/> <Login />  </>} />
        <Route path="/signup" element={<>  <Navbar/> <Signup />  </>} />
        <Route path="/dashboard" element={<> <Navbar/> <Dashboard />  </>} >
              <Route path="profile" element={<Profile />} />
              <Route path="your-blog" element={<YourBlog />} />
              <Route path="comments" element={<Comments />} />
              <Route path="write-blog" element={<CreateBlog />} />
              <Route path="write-blog/:blogId" element={<UpdateBlog />} /> 
        </Route>
        <Route path="/blogs/:blogId" element={<>  <Navbar/> <BlogView />  </>} />
      </Routes>
    </div>
  )
}

export default App
