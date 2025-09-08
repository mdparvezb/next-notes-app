"use client";
import { setOpenModal } from "@/redux/feature/appSlicer";
import axios from "axios";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const Modal = () => {
  const openModal = useSelector((store) => store.appSlicer.openModal);
  const emailID = useSelector((store) => store.appSlicer.emailID);
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function closeModal(e) {
    e.preventDefault();
    dispatch(setOpenModal(false));
    setTitle("");
    setDescription("");
  }

  async function noteSubmitHandler(e) {
    e.preventDefault();
    if (!title || !description) {
      toast.error("All fields are required");
    } else {
      const noteData = {
        title: title.trim(),
        description: description.trim(),
        email: emailID,
      };

      const response = await axios.post("/api/savenote", noteData);

      if (!response.data.token) {
        localStorage.clear();
        dispatch(setUser(''));
        router.push("/login");
      }

      dispatch(setOpenModal(false));
      toast.success(response.data.message);
      setTitle("");
      setDescription("");
    }
  }
  return (
    <div
      className={`w-full h-[100vh] absolute top-0 left-0 z-50 bg-[rgba(0,0,0,0.5)] ${
        openModal ? "block" : "hidden"
      }`}
    >
      <div className="flex flex-col bg-yellow-50  w-[90%] md:w-[400px] absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] shadow-xl px-4 py-6 rounded-md">
        <h2 className="text-blue-900 text-2xl font-bold text-center py-2">
          Add Quick Notes
        </h2>
        <form className="flex flex-col gap-2">
          <div className="flex flex-col gap-1">
            <label>Title</label>
            <input
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              type="text"
              placeholder="Enter title"
              className="px-2 py-1 shadow-md rounded border-1 border-gray-200 bg-gray-100 focus:outline-blue-200"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label>Enter your note here</label>
            <textarea
              onChange={(e) => setDescription(e.target.value)}
              value={description}
              placeholder="Enter note"
              rows={"5"}
              className="px-2 py-1 shadow-md rounded border-1 border-gray-200 bg-gray-100 focus:outline-blue-200 resize-none"
            ></textarea>
          </div>
          <div className="flex gap-1 pt-2 justify-end">
            <button
              onClick={closeModal}
              className="py-2 px-4 transition hover:bg-red-700 bg-red-600 text-white text-sm rounded-md cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={noteSubmitHandler}
              className="py-2 px-4 bg-gray-900 hover:bg-gray-700 transition text-white text-sm rounded-md cursor-pointer"
            >
              Save and close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
