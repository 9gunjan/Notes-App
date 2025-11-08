import React from "react";
import NoteList from "./NoteList";

const AddNote = (props) => {
  const { notes, setNotes , handleEdit, handleDelete} = props;
  return <NoteList  notes={notes} setNotes={setNotes} handleEdit={handleEdit} handleDelete={handleDelete}/>;
};

export default AddNote;
