"use client";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function submitHandler(e) {
    e.preventDefault();
    if (!username || !email || !password) {
      toast.error("All fields are required");
    } else {
      const formData = { username: username, email: email, password: password };
      const response = await axios.post("/api/signup", formData);
      setUsername("");
      setEmail("");
      setPassword("");
      router.push("/login");
      {
        response.data.success
          ? toast.success(response.data.message)
          : toast.error(response.data.message);
      }
    }
  }

  return (
    <div className="w-full h-[100vh] flex justify-center items-center px-4">
      <form
        className="w-full md:w-[460px] bg-white px-3 md:px-10 py-4 flex flex-col 
      shadow-[0_0_10px_rgba(0,0,0,0.2)] gap-4 rounded"
      >
        <h1 className="text-2xl font-bold text-center">Register</h1>

        <div className="flex flex-col gap-1">
          <label className="text-gray-700">Your Name</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            className="px-2 py-2 bg-white border-1 border-gray-200 focus:outline-blue-200"
            placeholder="Enter your name"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-gray-700">Email Address</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="px-2 py-2 bg-white border-1 border-gray-200 focus:outline-blue-200"
            placeholder="Enter email address"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-gray-700">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="px-2 py-2 bg-white border-1 border-gray-200 focus:outline-blue-200"
            placeholder="Enter password"
          />
        </div>
        <div>
          <p className="text-center text-gray-700">
            Have an account? Login{" "}
            <Link className="text-blue-600" href={"/login"}>
              Here
            </Link>
          </p>
        </div>
        <button
          onClick={submitHandler}
          className="shadow-md px-6 py-2 transition hover:bg-orange-800 bg-orange-700 text-white rounded cursor-pointer"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
