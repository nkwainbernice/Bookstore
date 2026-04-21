import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Home from './Components/Home'
import Categories from './Components/Categories'
import BookList from "./Components/BookList";


import React from 'react'

export const App = () => {
  const router = createBrowserRouter(
    [
      {path:'/',
        element:<Home/>,
        children:[
        {path:'/',element:<BookList/>},
        {path:'/categories',element:<Categories/>,
        },
      ]
    },
    ]
  );
  return (
    <>
   < RouterProvider router = {router} />
    </>
  )
}

export default App;
