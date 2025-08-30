import React from "react";

function Smarter() {    
    return (
        <div className="smarter-block">
           <h1>Get smarter, with our blog.</h1>
           <ul className="smarter-list">
            <li className="smarter-list-el">
                
                <img src="smarter1.png"></img>
                <div className="smarter-list-main-block">
                <span className="smarter-el-category">Improvements</span>
                <h3>Automating Daily Tasks from Your Phone</h3>
                <p>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
                <span>April 24, 2022</span>
                </div>
            </li>
            <li className="smarter-list-el">
                <img src="smarter2.png"></img>
                <div className="smarter-list-main-block">
                <span className="smarter-el-category">Tips & Tricks</span>
                <h3>Can You Automate Group Learning?</h3>
                <p>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
                <span>April 24, 2022</span>
                </div>
            </li>
            <li className="smarter-list-el">
                <img src="smarter3.png"></img>
                <div className="smarter-list-main-block">
                <span className="smarter-el-category">News</span>
                <h3>Our $3,000,000 B Round Investors</h3>
                <p>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
                <span>April 24, 2022</span>
                </div>
            </li>
           </ul>
           <button className="nav-btn btn smarter-btn">See All Posts</button>
        </div>
    )
        
    
}

export default Smarter;