import React from 'react'

function Footer() {
    return(
        <div>
            
            <ul className='footer'>
                <li className='footer-el'>
                    <img src="logo.png"></img>
                    <span>Built by <span className='footer-link'>Nikolai Bain.</span></span>
                    <span>Powered by <span className='footer-link'>Webflow.</span></span>
                </li>
                <li className='footer-el'>
                    <h2 className='footer-el-header'>Info</h2>
                    <a className='footer-el-link'>Features</a>
                    <a className='footer-el-link'>Pricing</a>
                    <a className='footer-el-link'>Blog</a>
                    <a className='footer-el-link'>Support</a>
                    <a className='footer-el-link'>Terms & Conditions</a>
                    <a className='footer-el-link'>Privacy Policy</a>
                </li>
                <li className='footer-el'>
                    <h2  className='footer-el-header'>Admin</h2>
                    <a className='footer-el-link'>Style Guide</a>
                    <a className='footer-el-link'> Licenses</a>
                    <a className='footer-el-link'>Instructions</a>
                    <a className='footer-el-link'>Changelog</a>
                    <a className='footer-el-link'>Password</a>
                    <a className='footer-el-link'>404</a>
                </li>
                <li className='footer-el'>
                    <h2  className='footer-el-header'>Newsletter</h2>
                    <span className='footer-el-descr'>Sign up for the latest<br></br> news, company insights,<br></br> and Whirl updates.</span>
                    <div class="input-wrapper">
  <input type="email" placeholder="Your email" />
  <button type="submit" class="arrow-btn">→</button>
</div>
                    
                </li>
            </ul>
            <hr></hr>
                    <span>© 2022 Whirl. All Rights Reserved. Illustrations by <span  className='footer-link'>Streamline</span></span>
                    <div>
                        <img></img>
                    </div>
        </div>
    )
}

export default Footer;

