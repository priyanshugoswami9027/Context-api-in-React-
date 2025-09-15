import React,{useState,useContext} from "react";
import UserContext from "../context/UserContext";
function Login() {
     const [username, setUsername] = useState("");
     const [password, setPassword] = useState("");
    const { setUser } = useContext(UserContext);


    const handleSubmit = (e) => {
        e.preventDefault();
        setUser({ name: username, password: password });
    }
  return (
    <div>
      <h1>Login Page</h1>
      <input type="text" placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
      {"    "}
      <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleSubmit}>Login</button>
    </div>
  );
}

export default Login;
