import React, { useState } from "react";

function Login() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  function handleChange(e) {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  }

  function handleLogin(e) {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      setErrorMsg("No user found. please register first.");
      return;
    }

    if (
      savedUser.email === loginData.email &&
      savedUser.password === loginData.password
    ) {
      setSuccessMsg("Login Successful!");
    } else {
      setErrorMsg("Incorrect email or password");
    }
  }
  return (
    <div>
      <h2>Login Page</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          name="email"
          placeholder="Email"
          value={loginData.email}
          onChange={handleChange}
        />
        <br />

        <input type="password"
        name="password"
        placeholder="Password"
        value={loginData.password}
        onChange={handleChange}
        />
        <br />

        <button type="submit">Login</button>
      </form>

      {errorMsg && <p style={{color: "red"}}>{errorMsg}</p>}
      {successMsg && <p style={{color: "green"}}>{successMsg}</p>}
    </div>
  );
}

export default Login;
