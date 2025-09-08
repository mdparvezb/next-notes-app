"use client";
import { setEmailID, setUser } from "@/redux/feature/appSlicer";
import axios from "axios";
import { useRouter } from "next/navigation";
import React from "react";
import { CgProfile } from "react-icons/cg";
import { useDispatch, useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((store) => store.appSlicer.user);
  const email = useSelector((store) => store.appSlicer.emailID);
  const dispatch = useDispatch();
  const router = useRouter();
  const deleteUser = async () => {
    const response = await axios.delete("/api/deleteuser", {
      params: { email: email },
    });
    if (response.data.success) {
      dispatch(setUser(""));
      dispatch(setEmailID(""));
      localStorage.clear();
      router.push("/login");
    }
  };
  return (
    <div className="bg-gray-50 h-screen w-full flex justify-center px-4 items-center">
      <div className="bg-white pt-10 pb-20 flex flex-col gap-6 w-[500px] p-4 shadow-lg rounded-2xl">
        <div className="flex gap-2 justify-center items-center">
          <CgProfile size={30} className="text-blue-800" />
          <h2 className="text-center font-bold text-3xl">Profile</h2>
        </div>
        <div className="flex flex-col gap-1 max-w-[400px]">
          <p className="text-sm w-full">User Name</p>
          <h2 className="w-full text-lg font-semibold border border-gray-300 px-2 p-y-1">
            {user}
          </h2>
        </div>

        <div className="flex flex-col gap-1 max-w-[400px]">
          <p className="text-sm w-full">Email Address</p>
          <h2 className="w-full text-lg font-semibold border border-gray-300 px-2 p-y-1">
            {email}
          </h2>
        </div>
        <div className="mt-4 flex justify-center items-center">
          <button
            onClick={deleteUser}
            className="px-4 py-2 hover:cursor-pointer bg-red-700 text-white"
          >
            DELETE ACCOUNT
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
