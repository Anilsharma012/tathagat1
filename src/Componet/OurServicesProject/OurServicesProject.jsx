import React from "react";
import "./OurServices.css";
import app from "../../images/mmmm_files/httpswww.helpinghsociety.com.png"
import apps from "../../images/mmmm_files/httpsdrsurendrachoudhary.com.jpg"
import girl from "../../images/mmmm_files/hindu-kanya-cllg.png"
import huiny from "../../images/mmmm_files/ERP-Hindukanya.jpg"




const IMG_BASE = "/projects/";
const PLACEHOLDER = `${IMG_BASE}placeholder.jpg`;


const TABS = ["Website", "ERP Softwares", "E-Commerce", ,"Android Application"];





const DATA = {

  Website: [
    {
      title: "Helping Hand Society",
      desc:
        "Helping Hand Society, developed by MSoftcode, is a digital platform designed to connect volunteers, donors, and communities, enabling transparent fundraising, efficient resource management, and impactful social initiatives.",
      img: app, 
      location: "Jind, Haryana 126102",
      website: "https://helpingsociety.com/",
    },
    {
      title: "drsurendrachaudhary",
      desc:
        "Digital healthcare platform that simplifies medical practice management with online appointments, patient records, and secure data handling.",
      img: apps, 
      location: "Gohana Road, near BSNL Exchange, Jind, Haryana 126102",
      website: "https://drsurendrachaudhary.com/",
    },
    {
      title: "Android App - Skylark",
      desc: "Android application showcase with modern UI and smooth performance.",
      
      img:girl,
      location: "India",
      website: "https://example.com/skylark",
    },
    
  ],
  "ERP Softwares": [
    {
      title: "School ERP Suite",
      desc:
        "Complete academic, fees, exams, transport & HR modules with analytics dashboard for institutions.",
      img: huiny,
      location: "Pan-India",
      website: "https://example.com/school-erp",
    },
  ],
  "E-Commerce": [
    {
      title: "UrbanKart",
      desc:
        "Modern e-commerce storefront with product filters, coupons, multi-vendor support and wallet.",
      img: huiny,
      location: "India",
      website: "https://example.com/urbankart",
    },
  ],
  "Android Application": [
    {
      title: "Delivery Partner App",
      desc:
        "Realtime orders, route optimization, COD settlement and push notifications.",
      img: huiny,
      location: "India",
      website: "https://example.com/delivery-app",
    },
  ],
};

const LocIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
    <path
      fill="#0c5162"
      d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
    />
  </svg>
);
const WebIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
    <img src={app} alt="" />
    <path
      fill="#0c5162"
      d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2Zm6.93 9h-3.23a15.6 15.6 0 0 0-1.2-5.02A8.02 8.02 0 0 1 18.93 11Zm-6.93 9.93A13.5 13.5 0 0 1 8.8 13H15.2a13.5 13.5 0 0 1-3.2 7.93ZM8.8 11a13.5 13.5 0 0 1 3.2-7.93A13.5 13.5 0 0 1 15.2 11H8.8ZM6.5 11H3.07A8.02 8.02 0 0 1 9.5 3.98C8.7 6 8.27 8.44 8.2 11Zm9.3 2c-.07 2.56-.5 5-1.3 7.02A8.02 8.02 0 0 0 20.93 13H15.8ZM3.07 13H6.3c.07 2.56.5 5 1.3 7.02A8.02 8.02 0 0 1 3.07 13Z"
    />
  </svg>
);


const resolveImg = (img) => {
  if (!img) return PLACEHOLDER;

  
  if (img.startsWith("http://") || img.startsWith("https://") || img.startsWith("data:")) {
    return img;
  }

  
  if (img.startsWith("/")) {
    return img;
  }

  
  return `${IMG_BASE}${img}`;
};

function OurServicesProject() {
  const [active, setActive] = React.useState(TABS[0]);
  const list = DATA[active] || [];

  return (
    <section className="proj-wrap">
      {/* Heading */}
      <div className="proj-head">
        <span className="proj-chip">PROJECTS</span>
        <h2 className="proj-title">Our Recent Projects</h2>
        <p className="proj-sub">
          Trusted by 133+ companies worldwide for delivering exceptional digital solutions
        </p>
      </div>

      
      <div className="proj-tabs">
        {TABS.map((t) => (
          <button
            key={t}
            className={`proj-tab ${active === t ? "active" : ""}`}
            onClick={() => setActive(t)}
            type="button"
          >
            {t}
          </button>
        ))}
      </div>

      
      <div className="proj-list">
        {list.map((p, i) => {
          const src = resolveImg(p.img || p.imgUrl || "");
          return (
            <article className="proj-card" key={`${p.title}-${i}`}>
              <div className="proj-media">
                <img
                  src={src}
                  alt={p.title}
                  loading={i < 2 ? "eager" : "lazy"}
                  onError={(e) => {
                    if (e.currentTarget.src !== PLACEHOLDER) {
                      e.currentTarget.src = PLACEHOLDER;
                    }
                  }}
                />
              </div>

              <div className="proj-body">
                <h3 className="proj-card-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>

                <div className="proj-meta">
                  <div className="meta-row">
                    <LocIcon />
                    <span className="meta-text">
                      <strong>Location :</strong> {p.location}
                    </span>
                  </div>
                  <div className="meta-row">
                    <WebIcon />
                    <span className="meta-text">
                      <strong>Website :</strong>{" "}
                      {p.website ? (
                        <a href={p.website} target="_blank" rel="noopener noreferrer">
                          {p.website}
                        </a>
                      ) : (
                        "—"
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      
      <div className="proj-cta">
        <a className="proj-btn" href="/projects">
          View All Projects <span className="proj-arrow">➜</span>
        </a>
      </div>
    </section>
  );
}

export default OurServicesProject;