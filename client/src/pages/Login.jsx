import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import API from "../api/axios";


function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await API.post("/auth/login", formData);

      localStorage.setItem(
        "userInfo",
        JSON.stringify(res.data)
      );

      navigate("/chat");

    } catch (error) {
      alert(error.response.data.message);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center">

      <form
        onSubmit={handleSubmit}
        className="border p-6 rounded w-80 space-y-4"
      >

        <h1 className="text-2xl font-bold">
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border w-full p-2"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border w-full p-2"
          onChange={handleChange}
        />

        <button className="bg-black text-white w-full p-2">
          Login
        </button>

        <p>
          No account?{" "}
          <Link
            to="/register"
            className="text-blue-500"
          >
            Register
          </Link>
        </p>

      </form>
    </div>
  );
}

export default Login;