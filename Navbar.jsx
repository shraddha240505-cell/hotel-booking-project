import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: "#2563eb",
        color: "white",
        position: "sticky",
        top: 0,
      }}
    >
      <h2>🏨 HotelBook</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <NavLink to="/" style={navStyle}>
          Home
        </NavLink>

        <NavLink to="/hotels" style={navStyle}>
          Hotels
        </NavLink>

        <NavLink to="/about" style={navStyle}>
          About
        </NavLink>
      </div>
    </nav>
  );
}

const navStyle = ({ isActive }) => ({
  color: isActive ? "yellow" : "white",
  textDecoration: "none",
  fontWeight: isActive ? "bold" : "normal",
});

export default Navbar;