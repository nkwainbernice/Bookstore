import React from 'react'

import { NavLink } from "react-router-dom";
const links = [
    {path: '/',text:'BOOKS'},
    {path:'/categories',text:'CATEGORIES'},
];

const NavBar = () => {
  return (
    <div>
    <nav>
         <h1>BOOKSTORE CMS</h1>
         <ul>
            {
                links.map((link) => 
                    <li key ={link.text}>
                        <NavLink to={link.path}>{link.text}</NavLink>
                    </li>
                )
            }
         </ul>
    </nav>
    </div>
  )
}

export default NavBar