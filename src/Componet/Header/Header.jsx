import React from 'react'
import './Header.css';
import logo from '../../images/mmmm_files/logo.png'; 
function Header() {
    return (
        <nav className="navbar">
      <div className="logo">
        <img  alt="MSOFTCODE Logo" src={logo} className='logo2' />
      </div>
      <ul className="nav-links">
        <li>About</li>
        <li>Services</li>
        <li>Clients</li>
        <li>Team</li>
        <li>Career</li>
        <li>Contact</li>
        <li>Branches</li>
      </ul>
    
  
        {/* <div>
            
            <div className="header-content">
                <div className="header-left">
                    <h2>Logo</h2>
                    
                </div>

                <div className="header-right">
                    <ul>

                        <li>About</li>

                        <li>Services</li>

                        <li>Client</li>

                        <li>Team</li>

                        <li>Career</li>

                        <li>Contact</li>

                        <li>Branches</li>

                    </ul>

                </div>
            </div>

        </div> */}
       </nav> 
    )
}

export default Header
