import React, { useEffect, useState } from 'react'

function Post() {
    const [posts, setposts]= useState([]);
    useEffect(()=>{
        fetch("http://localhost:5003/posts").
            then((data)=> data.json()).
            then((data=> setposts(data))).
            catch(err=> console.log(err))
    },[]);
  return (
    <div className=' d-flex justify-content-center'>
        {posts.length > 0 ? (
            <div>
                {posts.map((Post)=>(
                    <div className='my-3' key={Post.id}>
                        <div className='d-flex m-1'>
                            <img className='dp rounded-circle m-2 ' src={Post.user.profile_pic} alt='Post'/>
                            <h5 className='m-3'>{Post.user.username}</h5>
                        </div>  
                        <img className='image' src={Post.image} alt='Post'/>
                        <div>
                            <i className="bi bi-heart"></i>
                            <i className="bi bi-chat-heart"></i>
                            <i className="bi bi-send"></i>
                            </div>
                            <div>
                              <b> {Post.likes}Likes </b>
                              </div>
                              <p>{Post.caption}</p>
                        </div>
                ))}
                </div>
        ) : (
            <div>
                loading posts
                </div>
        
        )}
    </div>
  )
}

export default Post