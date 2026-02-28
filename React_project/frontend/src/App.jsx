import React, { useState } from 'react'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Home from './pages/Home'
import Form from './pages/Form'
import Detail from './pages/Detail'
// import './index.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

const App = () => {
  const [posts, setPosts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("")

  const filteredPosts = selectedCategory
    ? posts.filter((p) => p.category === selectedCategory)
    : posts

  return (
    <>
      <Router>
        <Navbar setSelectedCategory={setSelectedCategory} />
        <Routes>
          {/* Define your routes here */}
          <Route path="/" element={<Home Data={filteredPosts} />} />
          <Route path="/detail/:id" element={<Detail posts={posts} />} />

          <Route path="/form" element={<Form setPosts={setPosts} />} />
        </Routes>

        <Footer/>
      </Router>   
        
    </>
  )
}

export default App