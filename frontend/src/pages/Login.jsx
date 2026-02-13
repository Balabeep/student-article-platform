import { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../api";

export default function Login() {
  const [form, setForm] = useState({});
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (user.role === "Teacher") navigate("/teacher");
      else navigate("/student");
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data } = await API.post("/auth/login", form);
    login(data);

    if (data.role === "Teacher") navigate("/teacher");
    else navigate("/student");
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-800 to-blue-500 text-white items-center justify-center p-10">
        <div className="max-w-sm text-center space-y-6">
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-sm opacity-90">
            Login to access your dashboard and continue learning.
          </p>

          <div className="flex justify-center gap-4 pt-4">
            <div className="w-8 h-8 bg-white/20 rounded-full"></div>
            <div className="w-8 h-8 bg-white/20 rounded-full"></div>
            <div className="w-8 h-8 bg-white/20 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-100">

        <div className="bg-white w-full max-w-md p-8 rounded-lg shadow-xl">

          {/* Toggle */}
          <div className="flex justify-end gap-3 text-sm mb-6">
            <span className="text-blue-600 font-medium border-b-2 border-blue-600">
              Sign In
            </span>
            <Link
              to="/register"
              className="text-gray-500 hover:text-blue-600"
            >
              Register
            </Link>
          </div>

          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="email"
              required
              placeholder="Email"
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-blue-500 transition"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <input
              type="password"
              required
              placeholder="Password"
              className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-blue-500 transition"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            <button
              className="w-full mt-4 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              Sign In
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}