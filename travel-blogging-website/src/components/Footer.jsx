import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">
          <h2>🌍 : Thrift & Thriving </h2>
          <p>
            Share your travel stories, discover beautiful destinations,
            and inspire travelers around the world.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/create-post">Create Post</Link>
          <Link to="/my-posts">My Posts</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📧 support@thriftingthriving.com</p>
          <p>📍 India</p>
          <p>📞 +91 98765 43210</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 WanderWorld. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;