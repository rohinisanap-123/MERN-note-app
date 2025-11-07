import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import AddNote from "./AddNote";

function Home() {
  const [notes, setNotes] = useState([]);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const token = localStorage.getItem("token");

  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:5000/api/notes", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setNotes(res.data);
  };

  const addNote = async (title, content) => {
    await axios.post(
      "http://localhost:5000/api/notes",
      { title, content },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/api/notes/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchNotes();
  };

  // Handle Edit click
  const handleEdit = (note) => {
    setEditingNoteId(note._id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  // Handle Save click
  const handleSave = async (id) => {
    await axios.put(
      `http://localhost:5000/api/notes/${id}`,
      { title: editTitle, content: editContent },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setEditingNoteId(null);
    fetchNotes();
  };

  // Handle Cancel click
  const handleCancel = () => {
    setEditingNoteId(null);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <Navbar />
      <h2 style={{ textAlign: "center" }}>Your Notes</h2>
      <AddNote addNote={addNote} />

      <div style={{ textAlign: "center", marginTop: "10px",display:"flex" , flexWrap:"wrap",justifyContent:"center" }}>
        {notes.map((note) => (
          <div
            key={note._id}
            style={{
              border: "1px solid gray",
              margin: "10px auto",
              padding: "10px",
              width: "320px",
              borderRadius: "10px",
            }}
          >
            {editingNoteId === note._id ? (
              <>
                <input
                  style={{ width: "90%", padding: "5px", marginBottom: "8px" }}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <textarea
                  style={{ width: "90%", padding: "5px", marginBottom: "8px" }}
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                />
                <br />
                <button
                  onClick={() => handleSave(note._id)}
                  style={{ marginRight: "8px" }}
                >
                  Save
                </button>
                <button onClick={handleCancel}>Cancel</button>
              </>
            ) : (
              <>
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                <button
                  onClick={() => handleEdit(note)}
                  style={{ marginRight: "8px" }}
                >
                  Edit
                </button>
                <button onClick={() => deleteNote(note._id)}>Delete</button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;




