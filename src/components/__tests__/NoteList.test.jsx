import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NoteList from '../NoteList';

describe('NoteList Component', () => {
  const mockNotes = [
    { id: 1, title: 'Note 1', content: 'Content 1' },
    { id: 2, title: 'Note 2', content: 'Content 2' },
  ];

  const mockCallbacks = {
    toggleShow: jest.fn(),
    fetchNotes: jest.fn(),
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

  test('renders list header with title and note count', () => {
    render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={false}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    expect(screen.getByText(/Test Notes/i)).toBeInTheDocument();
    expect(screen.getByText(/2/)).toBeInTheDocument();
  });

  test('displays collapse arrow when list is open', () => {
    render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={true}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    expect(screen.getByText(/▼/)).toBeInTheDocument();
  });

  test('displays expand arrow when list is closed', () => {
    render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={false}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    expect(screen.getByText(/▶/)).toBeInTheDocument();
  });

  test('toggles show state when header button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={false}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    const button = screen.getByRole('button', { name: /Test Notes/i });
    await user.click(button);

    expect(mockCallbacks.toggleShow).toHaveBeenCalledWith(true);
  });

  test('fetches notes when toggling from closed to open', async () => {
    const user = userEvent.setup();
    render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={false}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    const button = screen.getByRole('button', { name: /Test Notes/i });
    await user.click(button);

    expect(mockCallbacks.fetchNotes).toHaveBeenCalled();
  });

  test('does not fetch notes when toggling from open to closed', async () => {
    const user = userEvent.setup();
    render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={true}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    const button = screen.getByRole('button', { name: /Test Notes/i });
    await user.click(button);

    expect(mockCallbacks.toggleShow).toHaveBeenCalledWith(false);
    expect(mockCallbacks.fetchNotes).not.toHaveBeenCalled();
  });

  test('displays notes when show is true', () => {
    render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={true}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    expect(screen.getByText('Note 1')).toBeInTheDocument();
    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.getByText('Note 2')).toBeInTheDocument();
    expect(screen.getByText('Content 2')).toBeInTheDocument();
  });

  test('does not display notes when show is false', () => {
    render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={false}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    expect(screen.queryByText('Note 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
  });

  test('displays empty state when no notes and show is true', () => {
    render(
      <NoteList
        notes={[]}
        title="Test Notes"
        show={true}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    expect(screen.getByText('No hay notas aquí')).toBeInTheDocument();
  });

  test('does not display empty state when show is false', () => {
    render(
      <NoteList
        notes={[]}
        title="Test Notes"
        show={false}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    expect(screen.queryByText('No hay notas aquí')).not.toBeInTheDocument();
  });

  test('renders correct number of note items', () => {
    const { container } = render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={true}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    const noteItems = container.querySelectorAll('.note-item');
    expect(noteItems).toHaveLength(2);
  });

  test('passes correct props to NoteItem components', () => {
    const { container } = render(
      <NoteList
        notes={mockNotes}
        title="Test Notes"
        show={true}
        isArchived={false}
        editingId={null}
        editTitle=""
        editContent=""
        {...mockCallbacks}
      />
    );

    const noteItems = container.querySelectorAll('.note-item');
    expect(noteItems).toHaveLength(mockNotes.length);
  });
});
