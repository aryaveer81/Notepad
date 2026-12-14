import { useState } from "react";
import Navbar from "../components/navbar";
import { useEffect } from "react";
import toast from "react-hot-toast";
import NoteCard from "../components/notecard";
import NotesNotFound from "../components/notenotfound";
import { isRateLimitError } from "../lib/api";
import { getNotes } from "../services/notesApi";

const HomePage = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const notes = await getNotes();
        console.log(notes);
        setNotes(notes);
      } catch (error) {
        setLoadFailed(true);
        console.log("Error fetching notes");
        console.log(error.response);
        if (!isRateLimitError(error)) {
          toast.error("Failed to load notes");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading notes...</div>}
        {!loading && !loadFailed && notes.length === 0 && <NotesNotFound />}
        {notes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default HomePage;