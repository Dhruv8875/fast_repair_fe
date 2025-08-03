import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { loginUser } from "../redux/Slice/User/user";
import logo from "../assets/logo.png"; 
import { PropagateLoader } from "react-spinners";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { loading, error, token } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  useEffect(() => {
    if (token) {
      window.location.href = "/dashboard";
    }
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-violet-800 to-blue-100 px-4">

      <form
        onSubmit={handleSubmit}
        className=" bg-gradient-to-br from-blue-200 via-violet-300 to-blue-100 shadow-2xl rounded-2xl px-8 py-6 w-full max-w-sm animate-fade-in"
      >
        <div className="flex justify-center ">
          <img
            src={logo}
            alt="Logo"
            className="w-36 h-36  "
          />
        </div>


        <div className="space-y-4">
          <input
            className="w-full px-4 py-2 border border-violet-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5100b8] focus:border-transparent transition duration-300"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full px-4 py-2 border border-violet-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5100b8] focus:border-transparent transition duration-300"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && (
          <p className="text-red-500 mt-2 text-sm text-center">{error}</p>
        )}

        <button
          className="w-full mt-6 bg-[#5100b8] hover:bg-violet-950 text-white font-semibold h-10 rounded-lg transition duration-300 disabled:opacity-50 flex items-center justify-center"
          type="submit"

        >
          <span className={`${loading ? 'mt-[-19px]' : ''}`}> {loading ? <PropagateLoader size={21} color="white" /> : "Login"}</span>
        </button>

        <p className="mt-4 text-sm text-center text-gray-500">
          Don’t have an account?{" "}
          <Link to={'/register'}><span className="text-[#5100b8] hover:underline cursor-pointer">
            Register
          </span></Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
