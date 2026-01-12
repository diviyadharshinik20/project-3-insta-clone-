import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Profile() {

    const [profile, setprofile] = useState(null);

    const [followers, setfollowers] = useState([]);

    const [unfollowed, setunfollowed] = useState(0);


    useEffect(() => {

        axios.get('http://localhost:5003/profile')
        .then(data => {setprofile(data.data); console.log(data)})
        .catch(err => console.log(err))

        axios.get('http://localhost:5003/followers')
        .then(data => setfollowers (data.data))
        .catch(err => console.log(err))
    },[unfollowed])

    function HandleOnChange(e) {

        setprofile(prev => ({

            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const handleupadate = async ()=>{
        axios.put('http://localhost:5003/profile',profile)
        .then(console.log('upadated'))
        .catch(err => console.log(err))
    }

   const handleunfollow = (id) => {
  axios
    .delete(`http://localhost:5003/followers/${id}`)
    .then(() => alert('unfollowed'))
    .then(setunfollowed(!unfollowed))
    .catch((err) => console.log(err));
};

    
  return (
    <div>
        {profile ? (

            <div className='m-5'>

                <img src={profile.profile_pic}
                  className='profile rounded-circle'/>
                <h5>{profile.username}</h5>

                <input type='text'
                value={profile.username}
                name='username'
                className='form-control my-4'
                onChange={HandleOnChange}/>

                <input type='text'
                 name='profile_pic'
                value={profile.profile_pic}
                className='form-control'
                onChange={HandleOnChange} />

                <button className='btn btn-info my-3'
                onClick={handleupadate}> UPDATE</button>

                </div>
        ):(

            <div>loading....</div>
        
        )}

        {followers.length>0 ? (
            followers.map(follower => (
                <div key= {follower.id} className='d-flex my-2'>
                    {follower.username}

                    <button className='btn btn-secondary ms-auto'
                    onClick={()=>{handleunfollow(follower.id)}}>unfollow</button>
                    </div>
            ))
        ):(

            <div>loading followers...</div>
        )}
    </div>
  )
}

export default Profile