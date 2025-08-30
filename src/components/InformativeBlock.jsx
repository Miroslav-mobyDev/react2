import React from "react";

function InformativeBlock() {    
    return (
        <div className="informative-block">

           <div className="informative-text-block">
            <h1 className="informative-header">Your everyday<br></br> tasks, automated.</h1>

            <p className="informative-description">Whirl lets you design and streamline<br></br> your everyday tasks and workflows<br></br> in just a few clicks.</p>

            <div className="informative-btn-block">
                <button className=" btn book-in-demo-btn">Book in Demo</button>
                <button className="nav-btn btn">Learn More </button>
            </div>
           </div>
           <img src="informativeblock.png" className="informative-img"></img>
        </div>
    )
        
    
}

export default InformativeBlock;