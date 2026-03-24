import { useState, useEffect } from "react";
import {
  getActiveNotes,
  getArchivedNotes,
  createNote,
  archiveNote,
  unarchiveNote,
  deleteNote,
  updateNote,
} from "./api/notesApi";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import "./components/App.css";

function App() {
  const [activeNotes, setActiveNotes] = useState([]);
  const [archivedNotes, setArchivedNotes] = useState([]);

  const [showActive, setShowActive] = useState(false);
  const [showArchived, setShowArchived] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");


  const fetchActiveNotes = async () => {
    const res = await getActiveNotes();
    setActiveNotes(res.data);
  };

  const fetchArchivedNotes = async () => {
    const res = await getArchivedNotes();
    setArchivedNotes(res.data);
  };

  useEffect(() => {
    fetchActiveNotes();
    fetchArchivedNotes();
  }, []);

  const handleCreate = async (noteData) => {
    await createNote(noteData);

    await fetchActiveNotes();
    await fetchArchivedNotes();
  };

  const handleArchive = async (id) => {
    await archiveNote(id);
    await fetchActiveNotes();
    await fetchArchivedNotes();
  };

  const handleUnarchive = async (id) => {
    await unarchiveNote(id);
    await fetchActiveNotes();
    await fetchArchivedNotes();
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta nota?")) {
      await deleteNote(id);
      await fetchActiveNotes();
      await fetchArchivedNotes();
    }
  };

  const handleEdit = (note) => {
    if (note) {
      setEditingId(note.id);
      setEditTitle(note.title);
      setEditContent(note.content);
    } else {
      setEditingId(null);
      setEditTitle("");
      setEditContent("");
    }
  };

  const handleUpdate = async (id) => {
    const note = [...activeNotes, ...archivedNotes].find(
      (n) => n.id === id
    );

    await updateNote(id, {
      title: editTitle,
      content: editContent,
      archived: note.archived,
    });

    setEditingId(null);
    setEditTitle("");
    setEditContent("");

    await fetchActiveNotes();
    await fetchArchivedNotes();
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>📝 Mis Notas</h1>
      </div>

      <div className="app-content">
        <NoteForm onCreate={handleCreate} />

        <div className="divider"></div>

        <NoteList
          notes={activeNotes}
          title="Notas Activas"
          show={showActive}
          toggleShow={setShowActive}
          fetchNotes={fetchActiveNotes}
          editingId={editingId}
          editTitle={editTitle}
          editContent={editContent}
          setEditTitle={setEditTitle}
          setEditContent={setEditContent}
          onEdit={handleEdit}
          onUpdate={handleUpdate}
          onArchive={handleArchive}
          onDelete={handleDelete}
          onUnarchive={handleUnarchive}
          isArchived={false}
        />

        <div className="divider"></div>

        <NoteList
          notes={archivedNotes}
          title="Notas Archivadas"
          show={showArchived}
          toggleShow={setShowArchived}
          fetchNotes={fetchArchivedNotes}
          editingId={editingId}
          editTitle={editTitle}
          editContent={editContent}
          setEditTitle={setEditTitle}
          setEditContent={setEditContent}
          onEdit={handleEdit}
          onUpdate={handleUpdate}
          onArchive={handleArchive}
          onDelete={handleDelete}
          onUnarchive={handleUnarchive}
          isArchived={true}
        />
      </div>
    </div>
  );
}

export default App;