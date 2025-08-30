import React from "react";

function CompanysBlock() {    
    return (
        <div>
           <h1 className="company-header">Trusted by 50 000+ companies</h1>

           <ul className="company-logos-block">
                <li>
                    <img src="focusfox.svg"></img>
                    
                </li>
                <li>
                    <img src="nowinech.svg"></img>
                   
                </li>
                <li>
                    <img src="optimer.svg"></img>
                    
                </li>
                <li>
                    <img src="cards.svg"></img>
                    
                </li>
           </ul>

           <ul className="company-cards-list">
            <li className="company-card yellow">
                <img src="trust1.svg" className="company-card-logo"></img>
                <h3 className="company-card-header">Fast. Really fast.</h3>
                <span className="company-card-text">Ut enim ad minim veniam, quis nostrud<br></br> exercitation ullamco laboris nisi ut<br></br> aliquip ex ea commodo consequat.</span>
            </li>
             <li className="company-card blue" >
                <img src="trust2.svg" className="company-card-logo"></img>
                <h3 className="company-card-header">More bang for buck.</h3>
                <span className="company-card-text">Ut enim ad minim veniam, quis nostrud<br></br> exercitation ullamco laboris nisi ut<br></br> aliquip ex ea commodo consequat.</span>
            </li>
             <li className="company-card pink">
                <img src="trust3.svg" className="company-card-logo"></img>
                <h3 className="company-card-header">Safe and secure.</h3>
                <span className="company-card-text">Ut enim ad minim veniam, quis nostrud<br></br> exercitation ullamco laboris nisi ut<br></br> aliquip ex ea commodo consequat.</span>
            </li>
           </ul>
        </div>
    )
        
    
}

export default CompanysBlock;