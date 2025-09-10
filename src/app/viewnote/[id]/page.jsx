"use client";
import { setUser } from "@/redux/feature/appSlicer";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const ViewNote = ({ params }) => {
  const [disable, setDisable] = useState(true);
  const [id, setId] = useState("true");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    fetchNoteById();
  }, []);

  async function fetchNoteById() {
    const response = await axios.post("/api/getnotebyid", { id: params.id });
    const token = response.data.token;
    if (!response.data.token) {
      dispatch(setUser(null));
      return router.push("/login");
    }
    if (response.data.success && token) {
      setId(response.data.data._id);
      setTitle(response.data.data.title);
      setDescription(response.data.data.description);
    }
  }

  async function deleteNoteHandler(noteId) {
    const response = await axios.delete("/api/deletenote", {
      params: { id: noteId },
    });
    if (response.data.success) {
      toast.success("Note deleted successfully");
      router.push("/");
    }
  }

  async function saveChangesHandler(noteId) {
    const updatedData = {
      title,
      description,
    };
    const response = await axios.put("/api/updatenote", updatedData, {
      params: { id: noteId },
    });
    const token = response.data.token;
    if (!token) {
      dispatch(setUser(null));
      return router.push("/login");
    }
    if (response.data.success && token) {
      router.push("/");
    }
  }
  return (
    <div className="w-full h-screen mt-20 flex flex-col justify-start items-center px-5 overflow-hidden">
      <h2 className="text-2xl md:text-3xl font-bold text-black">View Note</h2>
      <div className="w-full md:w-[480px] lg:w-[600px] mt-8 flex flex-col gap-2 items-center">
        <input
          onChange={(e) => setTitle(e.target.value)}
          defaultValue={title}
          disabled={disable}
          className="bg-gray-50 px-4 py-2 w-full md:w-[480px] lg:w-[600px] resize-none tracking-wider shadow-md border border-orange-100 focus:outline-blue-400"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={disable}
          className="bg-gray-50 p-4 w-full md:w-[480px] lg:w-[600px] min-h-[300px] resize-none tracking-wider shadow-md border border-orange-100 focus:outline-blue-400"
        ></textarea>

        <div className="w-full flex md:w-[480px] lg:w-[600px] justify-center gap-1 my-2">
          <button
            onClick={() => setDisable(false)}
            className="w-full px-4 py-2 bg-orange-400 text-white cursor-pointer hover:opacity-90 font-semibold"
          >
            EDIT
          </button>
          <button
            onClick={() => deleteNoteHandler(id)}
            className="w-full px-4 py-2 bg-red-600 text-white  cursor-pointer hover:opacity-90 font-semibold"
          >
            DELETE
          </button>
        </div>
        <button
          onClick={() => saveChangesHandler(id)}
          className="w-full px-4 py-2 bg-green-600 text-white cursor-pointer hover:opacity-90 font-semibold"
        >
          SAVE CHANGES
        </button>
      </div>
    </div>
  );
};

export default ViewNote;
