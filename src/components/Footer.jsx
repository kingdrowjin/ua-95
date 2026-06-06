import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid">
          <div>
            <Link to="/" className="brand">
              <span className="logo">U95</span>
              <span>UA-95 Infotech<small>Technology Partner</small></span>
            </Link>
            <p style={{ marginTop: 18 }}>
              A software systems integrator delivering enterprise applications, big-data analytics and IT outsourcing.
            </p>
            <form className="news" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email" aria-label="email" />
              <button aria-label="Subscribe"><i className="fa-solid fa-paper-plane"></i></button>
            </form>
            <div className="social" style={{ marginTop: 18 }}>
              <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
              <a href="#" aria-label="X"><i className="fa-brands fa-x-twitter"></i></a>
              <a href="#" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
              <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/company">About Us</Link></li>
              <li><Link to="/company#vision">Vision &amp; Mission</Link></li>
              <li><Link to="/company#team">Team</Link></li>
              <li><Link to="/career">Career</Link></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">Enterprise Apps</Link></li>
              <li><Link to="/services#big_data">Big Data Analytics</Link></li>
              <li><Link to="/services#system_integration">Integration</Link></li>
              <li><Link to="/products">Products</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li><i className="fa-solid fa-location-dot"></i> &nbsp;Your Street, Your City</li>
              <li><i className="fa-solid fa-phone"></i> &nbsp;+1 (000) 000-0000</li>
              <li><i className="fa-solid fa-envelope"></i> &nbsp;<a href="mailto:contact@ua95.qzz.io">contact@ua95.qzz.io</a></li>
            </ul>
          </div>
        </div>
        <div className="bottom">
          <span>{year} &copy; UA-95 Infotech. All Rights Reserved.</span>
          <span><a href="#">Privacy Policy</a> &nbsp;|&nbsp; <a href="#">Terms of Service</a></span>
        </div>
      </div>
    </footer>
  )
}
