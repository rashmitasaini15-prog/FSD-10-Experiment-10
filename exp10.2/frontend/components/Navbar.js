import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{ padding: "10px", background: "#eee" }}>
      <Link to="/">Home</Link> | 
      <Link to="/login"> Login</Link> | 
      <Link to="/register"> Register</Link>
    </div>
  );
}

export default Navbar;