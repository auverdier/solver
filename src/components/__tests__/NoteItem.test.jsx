import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NoteItem from '../NoteItem';

describe('NoteItem Component', () => {
  const mockNote = {
    id: 1,
    title: 'Test Note',
    content: 'Test Content',
  };

  const mockCallbacks = {
    onEdit: jest.fn(),
    onUpdate: jest.fn(),
    onArchive: jest.fn(),
    onDelete: jest.fn(),
    onUnarchive: jest.fn(),
    setEditTitle: jest.fn(),
    setEditContent: jest.fn(),
  };

  beforeEach(() => {
    Object.values(mockCallbacks).forEach(fn => fn.mockClear());
  });

  test('renders note title and content in view mode', () => {
    render(
      <NoteItem
        note={mockNote}
        editingId={null}
        editTitle=""
        editContent=""
        isArchived={false}
        {...mockCallbacks}
      />
    );

    expect(screen.getByText('Test Note')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  test('displays edit, archive, and delete buttons for active notes', () => {
    render(
      <NoteItem
        note={mockNote}
        editingId={null}
        editTitle=""
        editContent=""
        isArchived={false}
        {...mockCallbacks}
      />
    );

    expect(screen.getByRole('button', { name: /Editar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Archivar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Eliminar/i })).toBeInTheDocument();
  });

  test('displays restore and delete buttons for archived notes', () => {
    render(
      <NoteItem
        note={mockNote}
        editingId={null}
        editTitle=""
        editContent=""
        isArchived={true}
        {...mockCallbacks}
      />
    );

    expect(screen.getByRole('button', { name: /Restaurar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Eliminar/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Editar/i })).not.toBeInTheDocument();
  });

  test('calls onEdit when edit button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <NoteItem
        note={mockNote}
        editingId={null}
        editTitle=""
        editContent=""
        isArchived={false}
        {...mockCallbacks}
      />
    );

    const editButton = screen.getByRole('button', { name: /Editar/i });
    await user.click(editButton);

    expect(mockCallbacks.onEdit).toHaveBeenCalledWith(mockNote);
  });

  test('calls onArchive when archive button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <NoteItem
        note={mockNote}
        editingId={null}
        editTitle=""
        editContent=""
        isArchived={false}
        {...mockCallbacks}
      />
    );

    const archiveButton = screen.getByRole('button', { name: /Archivar/i });
    await user.click(archiveButton);

    expect(mockCallbacks.onArchive).toHaveBeenCalledWith(mockNote.id);
  });

  test('calls onDelete when delete button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <NoteItem
        note={mockNote}
        editingId={null}
        editTitle=""
        editContent=""
        isArchived={false}
        {...mockCallbacks}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /Eliminar/i });
    await user.click(deleteButton);

    expect(mockCallbacks.onDelete).toHaveBeenCalledWith(mockNote.id);
  });

  test('calls onUnarchive when restore button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <NoteItem
        note={mockNote}
        editingId={null}
        editTitle=""
        editContent=""
        isArchived={true}
        {...mockCallbacks}
      />
    );

    const restoreButton = screen.getByRole('button', { name: /Restaurar/i });
    await user.click(restoreButton);

    expect(mockCallbacks.onUnarchive).toHaveBeenCalledWith(mockNote.id);
  });

  test('renders edit mode when editingId matches note id', () => {
    render(
      <NoteItem
        note={mockNote}
        editingId={1}
        editTitle="Updated Title"
        editContent="Updated Content"
        isArchived={false}
        {...mockCallbacks}
      />
    );

    expect(screen.getByDisplayValue('Updated Title')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Updated Content')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Guardar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cancelar/i })).toBeInTheDocument();
  });

  test('updates editTitle when input changes in edit mode', async () => {
    const user = userEvent.setup();
    render(
      <NoteItem
        note={mockNote}
        editingId={1}
        editTitle="Updated Title"
        editContent="Updated Content"
        isArchived={false}
        {...mockCallbacks}
      />
    );

    const titleInput = screen.getByDisplayValue('Updated Title');
    await user.clear(titleInput);
    await user.type(titleInput, 'New Title');

    expect(mockCallbacks.setEditTitle).toHaveBeenCalled();
  });

  test('calls onUpdate when save button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <NoteItem
        note={mockNote}
        editingId={1}
        editTitle="Updated Title"
        editContent="Updated Content"
        isArchived={false}
        {...mockCallbacks}
      />
    );

    const saveButton = screen.getByRole('button', { name: /Guardar/i });
    await user.click(saveButton);

    expect(mockCallbacks.onUpdate).toHaveBeenCalledWith(mockNote.id);
  });

  test('calls onEdit with null when cancel button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <NoteItem
        note={mockNote}
        editingId={1}
        editTitle="Updated Title"
        editContent="Updated Content"
        isArchived={false}
        {...mockCallbacks}
      />
    );

    const cancelButton = screen.getByRole('button', { name: /Cancelar/i });
    await user.click(cancelButton);

    expect(mockCallbacks.onEdit).toHaveBeenCalledWith(null);
  });

  test('applies editing class when in edit mode', () => {
    const { container } = render(
      <NoteItem
        note={mockNote}
        editingId={1}
        editTitle="Updated Title"
        editContent="Updated Content"
        isArchived={false}
        {...mockCallbacks}
      />
    );

    expect(container.querySelector('.note-item.editing')).toBeInTheDocument();
  });

  test('does not apply editing class when not in edit mode', () => {
    const { container } = render(
      <NoteItem
        note={mockNote}
        editingId={null}
        editTitle=""
        editContent=""
        isArchived={false}
        {...mockCallbacks}
      />
    );

    expect(container.querySelector('.note-item.editing')).not.toBeInTheDocument();
  });
});
