import React, { useState } from 'react'
import './Form.css'

import { useNavigate } from 'react-router-dom'
const CATEGORIES = [
  'Entertainment',
  'Technology',
  'Sports',
  'Business', 
  'Health',
  'Science',
]

// pass data to home page and display in home page

const Form = ({setPosts}) => {
    const [formData, setFormData] = useState({
        category: "", 
        title : "",
         blogger_name: ""  ,
         image: "",
         description: ""
    })
    const Navigate = useNavigate();
    const handlesubmit = (e) => {
        e.preventDefault();
    // Append new post to posts array in parent
    setPosts(prev => [...prev, formData]);
        // emptyform after submit
        setFormData({
            category: "", 
            title : "",
                blogger_name: ""  ,
                image: "",
                description: ""
        })
        Navigate('/')
    

    }
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })

    }
  return (
    
    <div>
<form action="" onSubmit={handlesubmit}>
            <select  value={formData.category} name='category' onChange={handleChange} >
                <option value="">-- choose category --</option>
                {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
    <input value={formData.title} type="text" name='title' placeholder='title' onChange={handleChange} />
    <input value={formData.blogger_name} type="text" name='blogger_name' placeholder='blogger_name' onChange={handleChange} />
    <input value={formData.image} type="url" name='image' placeholder='image' onChange={handleChange} />
    <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={6}
              placeholder="Write a short description"
              style={{ width: '100%', padding: 8 }}
            />
    <button type='submit'>Submit</button>
</form>

 

    </div>
    

    

  )}

export default Form