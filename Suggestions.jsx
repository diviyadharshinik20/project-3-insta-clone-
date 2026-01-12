import React, { useEffect, useState } from 'react';
import axios from 'axios';
 function Suggestions() {
  const [profile, setprofile] = useState(null);
  const [suggestions, setsuggestions] = useState([]);

  useEffect(()=> {

    fetch('http://localhost:5003/profile').
    then(data => data.json()).
    then(data => setprofile(data)).
    catch(err => console.log(err))

    fetch('http://localhost:5003/Suggestions').
    then(data => data.json()).
    then(data => setsuggestions(data)).
    catch(err => console.log(err))

  }, []);

 const handlefollow = (id, username) => {
  axios
    .post('http://localhost:5003/followers', { id, username })
    .then(() => {
      alert('Followed');
    })
    .catch(err => console.error(err));
};



  return (
    <div>
      <div className='suggestions m-75 m-4'>
        {profile ?
      <div className='d-flex m-1'>
                            <img className='dp rounded-circle m-2 ' src={profile.profile_pic} alt='Post'/>
                            <h5 className='m-3'>{profile.username}</h5>
                            <small className='ms-auto text-primary'>Switch</small>
                        </div>
                        : <p> loading</p>
      }

      <div className='d-flex'>
        <p>Suggested for you</p>
        <b className='ms-auto'>See All</b>
      </div>


       {suggestions.length > 0 ? (
            <div>
                {suggestions.map((suggestion)=>(
                    <div key={suggestion.id}>
                        <div className='d-flex m-1'>
                            <img className='dp rounded-circle m-2 ' src={suggestion.profile_pic} alt='profile_pic'/>
                            <h5 className='m-3'>{suggestion.username}</h5>

                            <button
  className="btn btn-link text-info ms-auto"
  onClick={() => handlefollow(suggestion.id, suggestion.username)}
>
  Follow
</button>

                        </div>  
                        
                           
                        </div>
                ))}
                </div>
        ) : (
            <div>
                
                </div>
        
        )}
      </div>
      
    </div>
  )
}

export default Suggestions