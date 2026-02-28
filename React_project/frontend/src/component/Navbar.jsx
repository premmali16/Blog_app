import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Navbar.css' 

const Navbar = ({ setSelectedCategory }) => {
    const navigate = useNavigate();
  return (
    <>
        <nav className='navbar'>
            <div className='logo'>
                <h3>NEWS GEEK</h3>
            </div>
            <div className='nav-links'>
                <ul className='nav-list'>
                    <li onClick={() => { setSelectedCategory(""); navigate('/'); }}>Home</li>
                    <li onClick={() => { setSelectedCategory('Entertainment'); navigate('/'); }}>Entertainment</li>
                    <li onClick={() => { setSelectedCategory('Technology'); navigate('/'); }}>Technology</li>
                    <li onClick={() => { setSelectedCategory('Sports'); navigate('/'); }}>Sports</li>
                    <li onClick={() => { setSelectedCategory('Business'); navigate('/'); }}>Business</li>
                    <li onClick={() => { setSelectedCategory('Health'); navigate('/'); }}>Health</li>
                    <li onClick={() => { setSelectedCategory('Science'); navigate('/'); }}>Science</li>
                    <li onClick={() => navigate('/form')} style={{color: 'red', fontWeight: 'bold', border: '1px solid red', padding: '5px 10px', borderRadius: '5px'}}>ADD BLOG+</li>
                </ul>
                {/* vertical line */}
                
            </div>
            <div className='vertical-line'></div>



        </nav>

    </>
  )
}

export default Navbar