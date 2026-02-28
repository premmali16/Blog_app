import React from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'

const Detail = ({ posts = [] }) => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    
    // Get post from state or from posts array by index
    const post = location.state?.post || posts[id];

  return (
    <div style={{padding: '40px', maxWidth: '800px', margin: '0 auto'}}>
      {post ? (
        <div style={{backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px'}}>
          {post.image && <img src={post.image} alt={post.title} style={{width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px'}} />}
          <h1>{post.title}</h1>
          <p><strong>Author:</strong> {post.blogger_name}</p>
          <p><strong>Category:</strong> {post.category}</p>
          <hr />
          <p style={{fontSize: '16px', lineHeight: '1.6'}}>{post.description}</p>
          <button onClick={() => navigate(-1)} style={{padding: '10px 20px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', marginTop: '20px'}}>Go Back</button>
        </div>
      ) : (
        <div style={{textAlign: 'center'}}>
          <h2>Post not found</h2>
          <button onClick={() => navigate('/')} style={{padding: '10px 20px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer'}}>Back to Home</button>
        </div>
      )}
    </div>
  )
}

export default Detail