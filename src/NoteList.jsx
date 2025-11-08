import React from "react";

const NoteList = ({ notes, handleEdit , handleDelete}) => {
  return (
    <div>
      {notes.map((i) => (
        <div className="note-card" key={i.id}>
          <h3>{i.title}</h3>
          <p>{i.content}</p>
          <button onClick={() => handleEdit(i.id)}>Edit</button>
          <button onClick={() => handleDelete(i.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
