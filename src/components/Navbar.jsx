import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <span className="logo">My Anime</span>
      <div className="links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/items">Anime</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
