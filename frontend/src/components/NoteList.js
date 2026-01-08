import API from "../services/api";

const NoteList = ({ notes, refresh }) => {
  const deleteHandler = async (id) => {
    await API.delete(`/notes/${id}`);
    refresh();
  };

  return (
    <div>
      {notes.map((note) => (
        <div key={note._id}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => deleteHandler(note._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
