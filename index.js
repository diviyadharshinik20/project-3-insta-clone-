import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Viewstry from '../src/insta/Viewstry';
//import { BrowserRouter } from 'react-router-dom';
import Profile from './insta/Profile';
const router = createBrowserRouter(
  [
    {
      path:'/',
      element: <App/>
    },

    {
      path:'/Story/:id/:tot',
      element: <Viewstry/>,
      caseSensitive: false,
    },

    {

      path:'/Profile',
      element:<Profile />
    }
  ]
)

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 //<React.StrictMode>
   //<App />
  //</React.StrictMode>

  //<BrowserRouter>
  //<App />
 //</BrowserRouter>

  <RouterProvider router={router}/>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
