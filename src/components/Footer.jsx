import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h1>STRANGER THINGS</h1>

      <p>
        "The Gate Never Truly Closed..."
      </p>

      <div className="footer-line"></div>

      <span>
        Built with React • Inspired by the world of Hawkins
      </span>
      <div className="footer-links">

  <a
    href="https://www.linkedin.com/in/adarsh-shukla-a3b8b8324?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn
  </a>
</div>
<p className="copyright">
  © 2026 Adarsh Shukla
</p>
    </footer>
    
  );
}

export default Footer;