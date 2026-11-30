import { useEffect, useState } from "react";

import { useAuthStore } from "./useAuthStore";
import { useNotesStore } from "./useNotesStore";
import { useNavigate } from "react-router-dom";

export function Notes() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const signout = useAuthStore((s) => s.signOut);
  const { notes, loading, error, fetchNotes, addNote, updateNote, deleteNote } =
    useNotesStore();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user, fetchNotes]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingId) {
      await updateNote(editingId, title, content);
      setEditingId(null);
    } else {
      await addNote(title, content, user.id);
    }
    setTitle("");
    setContent("");
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content || "");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
  };

  function logout() {
    signout;
    navigate("/");
  }

  return (
    <div className="h95 bg72 p2 ">
      <div style={{ maxWidth: "800px" }}>
        <h2>My Secure Notes</h2>

        {error && <p style={{ color: "red" }}>Error: {error}</p>}

        {/* Create / Edit Form */}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w100 fsm bg70 mb1"
          />
          <textarea
            placeholder="Write your note..."
            rows={2}
            spellCheck={false}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="bg70 fsm br1 mb1"
          />
          <div className="fx mb2">
            <button className="bg51" type="submit">
              {editingId ? "Update Note" : "Add Note"}
            </button>
            {editingId && (
              <button className="bg51" onClick={handleCancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Notes List */}
        {loading ? (
          <p>Loading notes...</p>
        ) : notes.length === 0 ? (
          <p>No notes yet. Create your first one above!</p>
        ) : (
          <div
            className="w100"
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {notes.map((note) => (
              <div key={note.id} className="bg70 p2 br2">
                <div className="fxc jsb">
                  <h3 style={{ margin: "0 0 0.5rem 0" }}>{note.title}</h3>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button className="bg51" onClick={() => handleEdit(note)}>
                      Edit
                    </button>
                    <button
                      className="bg30"
                      onClick={() => deleteNote(note.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p style={{ margin: "0 0 0.75rem 0" }}>{note.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
