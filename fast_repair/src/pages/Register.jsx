import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { registerUser } from "../redux/Slice/User/user";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { PropagateLoader } from "react-spinners";

const Register = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser(form));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-violet-800 to-blue-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gradient-to-br from-blue-200 via-violet-300 to-blue-100 shadow-2xl rounded-2xl px-8 py-4 w-full max-w-sm animate-fade-in"
      >
        {/* ✅ Logo */}
        <div className="flex justify-center mb-">
          <img
            src={logo}
            alt="Logo"
            className="w-40 h-40 "
          />
        </div>

        <div className="space-y-4">
          <input
            name="name"
            placeholder="Name"
            className="w-full px-4 py-2 border border-violet-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5100b8] focus:border-transparent transition duration-300"
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            className="w-full px-4 py-2 border border-violet-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5100b8] focus:border-transparent transition duration-300"
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Phone"
            className="w-full px-4 py-2 border border-violet-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5100b8] focus:border-transparent transition duration-300"
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border border-violet-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5100b8] focus:border-transparent transition duration-300"
            onChange={handleChange}
          />
        </div>

        {error && (
          <p className="text-red-500 mt-2 text-sm text-center">{error}</p>
        )}

        <button
          className="w-full mt-6 bg-[#5100b8] hover:bg-violet-950 text-white font-semibold h-10 rounded-lg transition duration-300 disabled:opacity-50 flex items-center justify-center"
          type="submit"

        >
          <span className={`${loading ? 'mt-[-19px]' : ''}`}> {loading ? <PropagateLoader size={21} color="white" /> : "Register"}</span>
        </button>


        <p className="mt-4 text-sm text-center text-gray-500">
          Already have an account?{" "}
          <Link to={'/'}><span className="text-[#5100b8] font-semibold hover:underline cursor-pointer">
            Login
          </span></Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
