import { useRef } from "react";
import { verifyUser } from "../../data/users";
import "./login.css";

export default function Login({ setToken }) {
  const userRef = useRef(null);
  const passRef = useRef(null);

  const handleLogin = () => {
    const user = userRef.current.value.trim();
    const pass = passRef.current.value.trim();

    const userInfo = verifyUser(user, pass);

    if (userInfo === null) {
      alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
      userRef.current.focus();
    } else {
      setToken(userInfo.token);
    }

    
    userRef.current.value = "";
    passRef.current.value = "";
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        ref={userRef}
      />
      <input
        type="password"
        placeholder="Password"
        ref={passRef}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
