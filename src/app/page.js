"use client";
import Modal from "@/components/Modal";
import Note from "@/components/Note";
import { setOpenModal, setUser } from "@/redux/feature/appSlicer";
import axios from "axios";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Home() {
  const dispatch = useDispatch();
  const openModal = useSelector((store) => store.appSlicer.openModal);
  const emailID = useSelector((store) => store.appSlicer.emailID);
  const [notes, setNotes] = useState([]);
  const router = useRouter();
  const path = usePathname();

  const fetchNotes = async () => {
    const response = await axios.post("/api/getnote", { email: emailID });
    if (!response.data.token) {
      localStorage.clear();
      dispatch(setUser(""));
      router.push("/login");
    }

    return setNotes(response.data.data);
  };

  useEffect(() => {
    fetchNotes();
  }, [openModal, path]);

  return (
    <div className="bg-gray-200 min-h-[100vh]">
      <Modal />
      <div className="w-full flex justify-center ">
        {/* Add note button */}
        <div className="w-[300px] pt-20 flex justify-center">
          <button
            onClick={() => dispatch(setOpenModal(true))}
            className="flex items-center justify-center transition bg-orange-600 hover:bg-orange-700 text-white text-2xl font-bold py-2 px-10 rounded cursor-pointer"
          >
            Add Quick Note
          </button>
        </div>
      </div>
      {/* Show Notes */}
      <div className="w-full md:mt-4 grid place-items-center grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-14">
        {notes &&
          notes.map((note, index) => (
            <Note
              key={note._id}
              title={note.title}
              description={note.description}
              time={note.updatedAt}
              id={note._id}
              fetchNotes={fetchNotes}
            />
          ))}
      </div>
    </div>
  );
}
