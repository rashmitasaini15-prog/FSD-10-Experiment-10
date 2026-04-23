import { useState } from "react";
import axios from "axios";

function Register() {
  const [user, setUser] = useState({ username: "", password: "" });

  const handleRegister = async () => {
    await axios.post("http://localhost:5000/api/auth/register", user);
    alert("User registered");
  };

  return (
    <div>
      <h2>Register</h2>

      <input
        placeholder="Username"
        onChange={e => setUser({ ...user, username: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setUser({ ...user, password: e.target.value })}
      />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;