import { useState } from "react";
import "./App.css";
import AddNote from "./AddNote";

const dummyNotes = [
  { id: 1, title: "Meeting Notes", content: "Discuss project timeline" },
  { id: 2, title: "Meeting Notes2", content: "Discuss project timeline" },
  { id: 3, title: "Meeting Notes3", content: "Discuss project timeline" },
  { id: 4, title: "Meeting Notes4", content: "Discuss project timeline" },
];
let nextId = 5;

function App() {
  const [titleText, setTitleText] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState(dummyNotes);
  const [editId, setEditId] = useState(null);

  const handleAddNote = () => {
    if (titleText.trim() === "" || content.trim() === "") {
      alert("Cant be empty fill the title and content");
      return;
    }
    if (editId) {
      const updatedNotes = notes.map((n) =>
        n.id === editId ? { ...n, title: titleText, content: content } : n
      );

      setNotes(updatedNotes);
      setEditId(null);
      setTitleText(""), setContent("")
    } else {
      const updatedNotes = [
        {
          id: nextId++,
          title: titleText,
          content: content,
        },
        ...notes,
      ];
      setNotes(updatedNotes);
      setTitleText("");
      setContent("");
    }
  };

  const handleEdit = (i) => {
    const editableNote = notes.find((item) => item.id === i);
    if (!editableNote) return;
    setTitleText(editableNote.title);
    setContent(editableNote.content);
    setEditId(i);
  };

  const handleDelete = (i) => {
    const filteredList = notes.filter((item) => item.id !== i);
    setNotes(filteredList);
  };

  return (
    <div className="main-container">
      <h1>Notes App</h1>
      <input
        type="text"
        value={titleText}
        onChange={(e) => setTitleText(e.target.value)}
        placeholder="Enter Your title here"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter your content here"
      />
      <button onClick={handleAddNote} className="addnote-btn">
        {editId ? "Update Note" : "Add Note"}
      </button>

      <div>
        <AddNote
          notes={notes}
          setNotes={setNotes}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;
