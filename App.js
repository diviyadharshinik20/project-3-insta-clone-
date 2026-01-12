import React from 'react';
import './App.css';
import Sidebar from './insta/Sidebar';
import Feed from './insta/Feed';
import Suggestions from './insta/Suggestions';

function App() {
  return (
    <div className='d-flex vh-100'>
      <div className='w-20'><Sidebar /></div>
      <div className='w-50'> <Feed /></div>
      <div className='w-30'><Suggestions /></div>
    </div>
  )
}

export default App;
