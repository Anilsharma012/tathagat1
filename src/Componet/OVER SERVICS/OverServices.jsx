import React from 'react'
import "./Over Services.css";
import images5 from '../../images/mmmm_files/digital.png';
import service from "../../images/mmmm_files/service.png";
import sms from "../../images/mmmm_files/sms.png";
import app1 from '../../images/mmmm_files/app.png';
import development from "../../images/mmmm_files/development.png";
import erp1 from '../../images/mmmm_files/erp.png';
import seo from "../../images/mmmm_files/seo.png";



function OverServices() {
  return (
    <div>

      <section className="srv-wrap">
        <div className="srv-head">
          <span className="srv-pill">OUR SERVICES</span>
          <span className="srv-line" />
        </div>

        <div className="srv-scroll">
          <div className="srv-card">
            <img src={images5} alt="" className='images1' />
            <h4>Digital <br /> Marketingn and   SMO</h4>
          </div>
          <div className="srv-card">

            <img src={erp1} alt="" className='images1' />
            <h4>Enterprise <br /> Resource\nPlanning</h4>
          </div>
          <div className="srv-card">
            <img src={service} alt="" className='images1' />
            <h4>24X7 <br />Service\nSupport</h4>
          </div>
          <div className="srv-card">
            <img src={sms} alt="" className='images1' />
            <h4>Bulk SMS</h4>
          </div>
          <div className="srv-card">
            <img src={development} alt="" className='images1' />
            <h4>Web Designing <br /> &\nDevelopment</h4>
          </div>
          <div className="srv-card">
            <img src={seo} alt="" className='images1' />
            <h4>Search <br /> Engine\nOptimization</h4>
          </div>
          <div className="srv-card">
            <img src={app1} alt="" className='images1' />
            <h4>Android <br />App\nDevelopment</h4>
          </div>
        </div>
      </section>
      {/* <button className="srv-nav left"

        aria-label="Scroll left">‹</button> */}


      {/* <button className="srv-nav right"

        aria-label="Scroll right">›</button> */}
    </div>

  )
}

export default OverServices
