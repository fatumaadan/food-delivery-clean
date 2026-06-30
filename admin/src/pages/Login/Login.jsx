import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css"

const Login = ({ url }) => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    console.log("button clicked");
    

    try {
      const response = await axios.post(
        url + "/api/admin/login",
        data
      );
      console.log("RESPONSE:" ,response.data);
      

      if (response.data.success) {
        localStorage.setItem(
          "adminToken",
          response.data.token
        );
         
          window.location.reload(); 

        navigate("/orders");
  
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div className="login">
      <form onSubmit={onSubmitHandler}>
        <h2>Admin Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={data.email}
          onChange={onChangeHandler}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={data.password}
          onChange={onChangeHandler}
          required
        />

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;