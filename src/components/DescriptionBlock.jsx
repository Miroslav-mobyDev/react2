import React from "react";

function DescriptionBlock() {    
    return (
        <div className="description-block">
           <div>
            <h1 className="description-header">
              We will take care of everything, so you can get back to relaxing.
            </h1>
            <ul className="description-first-block">
                <li className="description-list-block">
                    <div className="description-list-el">
                    <img src="care1.svg" alt="Anti-loss" />
                    <h3 className="description-card-header">Anti-loss technology</h3>
                    </div>
                    <p className="description-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                </li>
                <li className="description-list-block">
                    <div className="description-list-el">
                    <img src="care2.svg" alt="Exchange" />
                    <h3 className="description-card-header">Exchange easily</h3>
                    </div>
                    <p className="description-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                </li>
                <li className="description-list-block">
                    <div className="description-list-el">
                    <img src="care3.svg" alt="Encrypted" />
                    <h3 className="description-card-header">Fully encrypted</h3>
                    </div>
                    <p className="description-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                </li>
                <li className="description-list-block">
                    <div className="description-list-el">
                    <img src="care4.svg" alt="Options" />
                    <h3 className="description-card-header">Plenty of options</h3>
                    </div>
                    <p className="description-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                </li>
            </ul>
           </div>
           <img src="descr.png" alt="Description illustration" className="description-img"/>
        </div>
    )
}

export default DescriptionBlock;
