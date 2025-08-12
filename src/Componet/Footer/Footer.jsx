import React from 'react'
import './Footer.css'
import logo from '../../images/mmmm_files/logo.png';
import face from '../../images/mmmm_files/facebook (2).png';
import twi from '../../images/mmmm_files/twitter (1).png';
import inst from '../../images/mmmm_files/instagram.png';
import linkedin from '../../images/mmmm_files/linkedin.png';
function Footer() {
  return (
    <div>
      <footer className="ms-footer">



        <div className="ms-container">
          <div className="ms-intro">
            <h2 className="ms-title">Our Services</h2>
            <p className="ms-intro-text">
              MSoftCode is a leading IT company providing a wide range of services,
              including iOS app development, Android app development, ERP systems,
              website design, UI &amp; UX design, SEO (search engine optimization),
              digital marketing, bulk SMS, and website development. Our expert team
              is dedicated to delivering high‑quality, innovative solutions tailored
              to meet the unique needs of our clients, ensuring their success in the
              digital landscape. At MSoftCode, we strive to exceed expectations by
              providing comprehensive and cutting‑edge services that drive growth and
              efficiency for businesses of all sizes.
            </p>
            <span className="ms-divider" />
          </div>
        </div>


        <div className="ms-container">
          <div className="ms-grid">

            <div className="ms-col">
              <div className="ms-logo-row">
                <img
                  src={logo}
                  alt="MSoftCode logo"
                  className="ms-logo"
                />

              </div>

              <p className="ms-about">
                MSoftCode, a top IT company, excels in app development, ERP systems,
                website design, UI/UX, SEO, and digital marketing, providing
                customized, high‑quality solutions for business growth.
              </p>

              <div className="ms-social">

                {/* <a href="https://www.facebook.com/msoftcode/" aria-label="Facebook" className="ms-social-btn" > */}
                 {/* <img src={face} alt="" className="ms-social-btn" href="https://www.facebook.com/msoftcode/" /> */}
                {/* </a> */}
                {/* <a href="https://www.facebook.com/msoftcode/" target="_blank" rel="noopener noreferrer">
                 <img src={face} alt="Facebook" className="ms-social-btn" />
                </a>

                <a href="https://www.instagram.com/msoftcode/#" aria-label="Twitter" className="ms-social-btn">
                 <img src={twi} alt="" />
                </a>
                <a href="https://www.instagram.com/msoftcode/#" aria-label="Instagram" className="ms-social-btn">
                  <img src={inst} alt="" />
                </a>
                <a href="https://www.linkedin.com/company/marut-soft-code-msoftcode/" aria-label="LinkedIn" className="ms-social-btn">
                  <img src={linkedin} alt="" />
                </a> */}
                <div className="ms-social">
  <a href="https://www.facebook.com/msoftcode/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
    <img src={face} alt="Facebook" className="ms-social-btn" />
  </a>

  <a href="https://twitter.com/msoftcode" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
    <img src={twi} alt="Twitter" className="ms-social-btn" />
  </a>

  <a href="https://www.instagram.com/msoftcode/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
    <img src={inst} alt="Instagram" className="ms-social-btn" />
  </a>

  <a href="https://www.linkedin.com/company/marut-soft-code-msoftcode/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
    <img src={linkedin} alt="LinkedIn" className="ms-social-btn" />
  </a>
</div>

              </div>
            </div>


            <div className="ms-col">
              <h3 className="ms-col-title">
                Contact Us
                <span className="ms-accent" />
              </h3>

              <ul className="ms-list">
                <li className="ms-list-item">
                  <div>
                    <strong>Office Location :</strong>
                    <address style={{ fontStyle: 'normal' }}>
                      Plot no. E-196, Office no 05, 5th floor, Phase 8B, Industrial Area,
                      Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160071
                    </address>
                  </div>
                </li>


                <li className="ms-list-item">

                  <div>
                    <strong>Email Support :</strong> info@msoftcode.com
                  </div>
                </li>

                <li className="ms-list-item">

                  <div>
                    +91‑9896336355, +91‑9896987797
                    <div className="ms-subtle">Contact Us</div>
                  </div>
                </li>

                <li className="ms-list-item">

                  <div>
                    <strong>Technical Support :</strong> +91‑9896336355
                  </div>
                </li>
              </ul>
            </div>


            <div className="ms-col">
              <h3 className="ms-col-title">
                Quick Links
                <span className="ms-accent" />
              </h3>

              <ul className="ms-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms &amp; Conditions</a></li>
                <li><a href="#">Refund Policy</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Founders</a></li>
              </ul>
            </div>


            <div className="ms-col">
              <h3 className="ms-col-title">
                Newsletter
                <span className="ms-accent" />
              </h3>

              <p className="ms-news-copy">Send Us a Newsletter</p>

              <form
                className="ms-form"
                onSubmit={(e) => {
                  e.preventDefault();

                  alert("Thanks! We’ll keep you posted.");
                }}
              >
                <label htmlFor="ms-email" className="sr-only">
                  Enter your email address
                </label>
                <input
                  id="ms-email"
                  type="email"
                  required
                  placeholder="Enter Your Email Address"
                  className="ms-input"
                />
                <button type="submit" className="ms-btn">
                  Submit

                </button>
              </form>
            </div>
          </div>
        </div>


        <div className="ms-bottom-bar" ><div style={{ backgroundColor: 'transparent', color: '#ffffff', padding: '10px', fontFamily: 'sans-serif', textAlign: 'center', fontSize: '14px', marginTop: '20px' }}>
          <span style={{ color: '#9ca3af' }}>Made With</span>{' '}
          <span style={{ color: 'red' }}>❤️</span>{' '}
          <span style={{ color: '#9ca3af' }}>by</span>{' '}
          <span style={{ color: 'red' }}>MSOFTCODE</span>{' '}
          <span style={{ color: '#9ca3af' }}>| Powered & © by</span>{' '}
          <span style={{ color: 'red' }}>MSOFTCODE</span>
        </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer