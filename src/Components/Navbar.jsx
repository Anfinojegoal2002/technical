import React from 'react'


const Navbar = () => {
  return (
    <div>
       <navbar className="navbar">

         <div className='cents'>
        
           <h1>66CENTS</h1>   
           <div> <h3>find here live here</h3> </div> 
             </div> 
      <nav>
        <ul className='nav_right'>
            <li><a>Home</a></li>
            <li><a>Contact</a></li>
            <li><a>Login/register</a></li>
            <button className='nav_btn'>post property</button>
        </ul>
      </nav>
           
       </navbar>
    
    </div>
  )
}

export default Navbar
