import NoteItem from "./NoteItem";

function NoteList({
  notes,
  title,
  show,
  toggleShow,
  fetchNotes,
  editingId,
  editTitle,
  editContent,
  setEditTitle,
  setEditContent,
  onEdit,
  onUpdate,
  onArchive,
  onDelete,
  onUnarchive,
  isArchived,
}) {
  return (
    <div className="note-list">
      <div className="note-list-header">
        <button
          onClick={async () => {
            if (!show) await fetchNotes();
            toggleShow(!show);
          }}
        >
          {show ? "▼" : "▶"} {title} ({notes.length})
        </button>
      </div>

      {show && notes.length > 0 ? (
        <div className="notes-container">
          {notes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              editingId={editingId}
              editTitle={editTitle}
              editContent={editContent}
              setEditTitle={setEditTitle}
              setEditContent={setEditContent}
              onEdit={onEdit}
              onUpdate={onUpdate}
              onArchive={onArchive}
              onDelete={onDelete}
              onUnarchive={onUnarchive}
              isArchived={isArchived}
            />
          ))}
        </div>
      ) : show ? (
        <div className="empty-state">
          <p>No hay notas aquí</p>
        </div>
      ) : null}
    </div>
  );
}

export default NoteList;
