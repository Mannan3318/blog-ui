import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <Link to="/" className="logo">
            Tech<span>Verse.</span>
          </Link>

          <p>Exploring technology, one article at a time.</p>
        </div>

        <div className="footer-right">
          <p>Designed by Mannan Mehirchandani</p>
          <p>© {new Date().getFullYear()} TechVerse</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;