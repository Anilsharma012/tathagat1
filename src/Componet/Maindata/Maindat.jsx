import React from 'react'
import './Maindata.css';

import Button from '../Button/Button';
import illustration from '../../images/mmmm_files/Group 2.png';

function Maindat() {
  return (
        <section className="hero">
      <div className="hero-text">
        <h1>
          Empowering with <br />
          <span className="highlight">Smart IT Solutions</span>
        </h1>
        <p className="services">
          Web | App | Cloud | UI/UX | Digital Services
        </p>
        <p className="description">
          MSOFTCODE empowers businesses with 10+ years of IT expertise. Delivering smart, scalable, and innovative tech solutions worldwide.
        </p>
        <div className="buttons">
          <Button text="Explore Services" variant="primary" />
          <Button text="Request a Callback" variant="secondary" />
        </div>
      </div>

      <div className="hero-image">
        <img
         src={illustration}
         alt="Illustration" />
      </div>
    </section>
  



  )
}

export default Maindat
