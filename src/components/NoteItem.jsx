function NoteItem({
  note,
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
    <div className={`note-item ${editingId === note.id ? 'editing' : ''}`}>
      {editingId === note.id ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
          />
          <div className="note-buttons">
            <button className="btn-save" onClick={() => onUpdate(note.id)}>✓ Guardar</button>
            <button className="btn-cancel" onClick={() => onEdit(null)}>✕ Cancelar</button>
          </div>
        </>
      ) : (
        <>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <div className="note-buttons">
            {!isArchived && (
              <button className="btn-edit" onClick={() => onEdit(note)}>✏️ Editar</button>
            )}
            {!isArchived && (
              <button className="btn-archive" onClick={() => onArchive(note.id)}>📦 Archivar</button>
            )}
            {isArchived && (
              <button className="btn-unarchive" onClick={() => onUnarchive(note.id)}>↩️ Restaurar</button>
            )}
            <button className="btn-delete" onClick={() => onDelete(note.id)}>🗑️ Eliminar</button>
          </div>
        </>
      )}
    </div>
  );
}

export default NoteItem;
