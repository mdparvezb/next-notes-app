"use client";
import { setUser, setEmailID } from "@/redux/feature/appSlicer";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const dispatch = useDispatch();

  async function loginSubmitHandler(e) {
    e.preventDefault();
    if (!email || !password) {
      toast.error("All fields required");
    } else {
      const loginDetails = {
        email: email,
        password: password,
      };
      const response = await axios.post("/api/signin", loginDetails);
      setEmail("");
      setPassword("");
      if (response.data.success) {
        localStorage.setItem("token", JSON.stringify(response.data.token));
        localStorage.setItem(
          "user",
          JSON.stringify({
            username: response.data.data.username,
            email: response.data.data.email,
          })
        );
        // dispatch(setUser(response.data.data.username));
        // dispatch(setEmailID(response.data.data.email));
        router.push("/");

        {
          response.data.success
            ? toast.success(response.data.message)
            : toast.error(response.data.message);
        }
      }

      if (!response.data.success) {
        toast.error(response.data.message);
      }
    }
  }

  return (
    <div className="w-full h-screen flex justify-center items-center px-4">
      <form
        className="w-full md:w-[460px] bg-white px-3 md:px-10 py-10 flex flex-col 
      shadow-[0_0_10px_rgba(0,0,0,0.2)] gap-4 rounded"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>

        <div className="flex flex-col gap-1">
          <label className="text-gray-700">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
            className="px-2 py-2 bg-white border-1 border-gray-200 focus:outline-blue-200"
            placeholder="Enter email address"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value.trim())}
            className="px-2 py-2 bg-white border-1 border-gray-200 focus:outline-blue-200"
            placeholder="Enter password"
          />
        </div>
        <div>
          <p className="text-center text-gray-700">
            Don't have account? Register{" "}
            <Link className="text-blue-600" href={"/register"}>
              Here
            </Link>
          </p>
        </div>
        <button
          onClick={loginSubmitHandler}
          className="px-6 py-2 bg-blue-700 hover:bg-blue-800 transition text-white rounded cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
