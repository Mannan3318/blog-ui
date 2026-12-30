import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          Tech<span>Verse.</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/#articles">Articles</Link>
        </nav>

        <span className="nav-tag">Explore. Learn. Grow.</span>
      </div>
    </header>
  );
}

export default Navbar;