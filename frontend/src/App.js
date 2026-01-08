import { useEffect, useState } from "react";
import API from "./services/api";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await API.get("/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <>
      <h1>Notes App</h1>
      <NoteForm refresh={fetchNotes} />
      <NoteList notes={notes} refresh={fetchNotes} />
    </>
  );
}

export default App;
