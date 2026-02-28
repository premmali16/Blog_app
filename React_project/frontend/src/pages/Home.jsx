import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

const Home = ({Data = []}) => {
  const navigate = useNavigate();
  return (
    <div className='home-container'>
      {Data.length === 0 ? (
        <p style={{textAlign:'center'}}>No posts yet. Add one from the form.</p>
      ) : (
        <div className='posts-grid'>
          {Data.map((post, idx) => (
            <div className='card' key={`${post.title}-${idx}`}>
               <img src={post.image} alt={post.title} />
               <h2>Title:{post.title}</h2>
              <p>Description:{post.description}</p>
              <p><strong>Author:</strong> {post.blogger_name}</p>
              <p><strong>Category:</strong> {post.category}</p>
              {/* Navigate to detail page with post data */}
              <button onClick={() => navigate(`/detail/${idx}`, { state: { post } })}>view more</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home