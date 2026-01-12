import React from 'react'
import {useNavigate} from 'react-router-dom'

function Sidebar() {

  const navigate = useNavigate();
  return (
    <div className='m-3 position-fixed'>
    <div className='d-flex flex-column gap-3'>
        <img className='logo-txt' src='/react/instatext.png' alt=''></img>
        <div><i className="bi bi-house-heart"></i>Home</div>
        <div><i className="bi bi-search-heart-fill"></i>Search</div>
        <div><i className="bi bi-compass-fill"></i>Explore</div>
        <div><i className="bi bi-play-circle"></i>Reels</div>
        <div><i className="bi bi-chat-heart"></i>Msg</div>
        <div><i className="bi bi-bell"></i>Notify details</div>
        <div><i className="bi bi-patch-plus"></i>Create</div>
        <div  onClick={() => navigate ('http://localhost:3004/profile')}><i className="bi bi-person-circle"></i>Profile</div>
    </div>
    <div className='d-flex flex-column gap-3 position-fixed bottom-0 mb-3 '>
        <div> <i className="bi bi-threads-fill"></i>Threads</div>
        <div> <i className="bi bi-list-stars"></i>More</div>
    </div>
    </div> 
  )
}

export default Sidebar