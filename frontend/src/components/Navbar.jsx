import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>ESE Complaint System</h2>

      <div>
        <Link to="/">Add Complaint</Link>
        <Link to="/complaints">Complaints</Link>
        <Link to="/update">Update Status</Link>
      </div>
    </nav>
  );
}

export default Navbar;