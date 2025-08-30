import React from "react";

function NavMenu() {    
    return (
        <div className="nav-menu">
            
            <nav className="nav">
                <img src="logo.png" className="nav-logo"></img>
                <ul className="nav-list">
                    <li className="nav-el">Features</li>
                    <li className="nav-el">Pricing</li>
                    <li className="nav-el">Integrations</li>
                    <li className="nav-el">Learn</li>
                </ul>
            </nav>
            <div className="nav-buttons-block">
                <button className="nav-btn btn">Sign In </button>
                <button className=" btn book-in-demo-btn">Book a Demo</button>
            </div>
        </div>
    )
        
    
}

export default NavMenu;