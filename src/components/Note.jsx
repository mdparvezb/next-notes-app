"use client";
import { setUser } from "@/redux/feature/appSlicer";
import axios from "axios";
import { redirect, useRouter } from "next/navigation";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const Note = ({ id, title, description, time, fetchNotes }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  //  Delete Notes
  async function deleteNote(id) {
    const response = await axios.delete("/api/deletenote", {
      params: { id: id },
    });
    if (!response.data.token) {
      dispatch(setUser(null));
      return router.push("/login");
      
    }

    fetchNotes();
    toast.success(response.data.message);
  }

  // Edit Note

  async function editNote(id) {
    redirect(`/viewnote/${id}`);
    // // first fetch the note with id
    // const response = await axios.post("/api/editnote", { id: id });
    // console.log(response.data);
  }

  return (
    <>
      <div className="relative w-full flex flex-col gap-2 bg-amber-200 hover:bg-amber-100 shadow-lg p-3 h-[250px] rounded-3xl ">
        <h3 className="text-lg py-2 font-bold overflow-hidden">{title}</h3>
        <p className="overflow-hidden py-1 mb-8">{description}</p>
        <div className="w-full flex justify-between px-4 absolute left-0 bottom-4">
          <span className="text-sm">{time.toLocaleString()}</span>
          <div className="flex gap-1 items-center">
            <div
              onClick={() => editNote(id)}
              className="hover:bg-gray-300 rounded-full p-1 cursor-pointer"
            >
              <MdEdit size={16} className=" text-blue-700" />
            </div>
            <div
              onClick={() => deleteNote(id)}
              className="hover:bg-gray-300 rounded-full p-1 cursor-pointer"
            >
              <MdDelete size={16} className=" text-red-700" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Note;
