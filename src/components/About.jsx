import React from "react";

function About() {    
    return (
        <div className="about-block">
           <h1 className="about-header">What's Whirl<br></br> all about?</h1> 
            <ul className="about-list">
                <li className="about-list-el">
                    <img src="about1.svg" className="about-logos"></img>
                    <h3 className="about-card-header">All on one place.</h3>
                    <p className="about-card-descr">Ut enim ad minim veniam,<br></br> quis nostrud exercitation<br></br> ullamco laboris nisi ut aliquip<br></br> ex ea commodo consequat.</p>
                </li>
                <li className="about-list-el">
                    <img src="about1.svg" className="about-logos"></img>
                    <h3 className="about-card-header">Get daily alerts.</h3>
                    <p>Ut enim ad minim veniam,<br></br> quis nostrud exercitation<br></br> ullamco laboris nisi ut aliquip<br></br> ex ea commodo consequat.</p>
                </li>
                <li className="about-list-el">
                    <img src="about2.svg" className="about-logos"></img>
                    <h3 className="about-card-header">Safe and secure.</h3>
                    <p>Ut enim ad minim veniam,<br></br> quis nostrud exercitation<br></br> ullamco laboris nisi ut aliquip<br></br> ex ea commodo consequat.</p>
                </li>
            </ul>
        </div>
    )
        
    
}

export default About;