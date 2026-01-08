import { useState } from "react";
import API from "../services/api";

const NoteForm = ({ refresh }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    await API.post("/notes", { title, content });
    setTitle("");
    setContent("");
    refresh();
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button>Add Note</button>
    </form>
  );
};

export default NoteForm;
