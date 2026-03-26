import "./NavBar.css";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
 <div>
 <nav className="navbar">

      {/* LEFT SIDE */}
      <div className="nav-left">
        <h2>Platform Settings</h2>
        <p>Configure and manage platform preferences</p>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        <button className="icon-btn">🌐</button>

        <button
          className="icon-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
 
    </nav>
 <div className="line"></div>
    </div>
  );
};

export default Navbar;