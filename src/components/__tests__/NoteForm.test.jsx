import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NoteForm from '../NoteForm';

describe('NoteForm Component', () => {
  const mockOnCreate = jest.fn();

  beforeEach(() => {
    mockOnCreate.mockClear();
  });

  test('renders form with input and textarea', () => {
    render(<NoteForm onCreate={mockOnCreate} />);
    
    expect(screen.getByPlaceholderText('Título')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Contenido')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Crear Nota/i })).toBeInTheDocument();
  });

  test('updates title input value on change', async () => {
    const user = userEvent.setup();
    render(<NoteForm onCreate={mockOnCreate} />);
    
    const titleInput = screen.getByPlaceholderText('Título');
    await user.type(titleInput, 'Test Title');
    
    expect(titleInput.value).toBe('Test Title');
  });

  test('updates content textarea value on change', async () => {
    const user = userEvent.setup();
    render(<NoteForm onCreate={mockOnCreate} />);
    
    const contentArea = screen.getByPlaceholderText('Contenido');
    await user.type(contentArea, 'Test Content');
    
    expect(contentArea.value).toBe('Test Content');
  });

  test('calls onCreate with form data on submit', async () => {
    const user = userEvent.setup();
    render(<NoteForm onCreate={mockOnCreate} />);
    
    const titleInput = screen.getByPlaceholderText('Título');
    const contentArea = screen.getByPlaceholderText('Contenido');
    const submitButton = screen.getByRole('button', { name: /Crear Nota/i });
    
    await user.type(titleInput, 'Test Title');
    await user.type(contentArea, 'Test Content');
    await user.click(submitButton);
    
    expect(mockOnCreate).toHaveBeenCalledWith({
      title: 'Test Title',
      content: 'Test Content',
      archived: false,
    });
  });

  test('clears form inputs after successful submission', async () => {
    const user = userEvent.setup();
    render(<NoteForm onCreate={mockOnCreate} />);
    
    const titleInput = screen.getByPlaceholderText('Título');
    const contentArea = screen.getByPlaceholderText('Contenido');
    const submitButton = screen.getByRole('button', { name: /Crear Nota/i });
    
    await user.type(titleInput, 'Test Title');
    await user.type(contentArea, 'Test Content');
    await user.click(submitButton);
    
    expect(titleInput.value).toBe('');
    expect(contentArea.value).toBe('');
  });

  test('shows alert when title is empty', async () => {
    const user = userEvent.setup();
    window.alert = jest.fn();
    render(<NoteForm onCreate={mockOnCreate} />);
    
    const contentArea = screen.getByPlaceholderText('Contenido');
    const submitButton = screen.getByRole('button', { name: /Crear Nota/i });
    
    await user.type(contentArea, 'Test Content');
    await user.click(submitButton);
    
    expect(window.alert).toHaveBeenCalledWith('Por favor completa todos los campos');
    expect(mockOnCreate).not.toHaveBeenCalled();
  });

  test('shows alert when content is empty', async () => {
    const user = userEvent.setup();
    window.alert = jest.fn();
    render(<NoteForm onCreate={mockOnCreate} />);
    
    const titleInput = screen.getByPlaceholderText('Título');
    const submitButton = screen.getByRole('button', { name: /Crear Nota/i });
    
    await user.type(titleInput, 'Test Title');
    await user.click(submitButton);
    
    expect(window.alert).toHaveBeenCalledWith('Por favor completa todos los campos');
    expect(mockOnCreate).not.toHaveBeenCalled();
  });

  test('does not submit when both fields are empty', async () => {
    const user = userEvent.setup();
    window.alert = jest.fn();
    render(<NoteForm onCreate={mockOnCreate} />);
    
    const submitButton = screen.getByRole('button', { name: /Crear Nota/i });
    await user.click(submitButton);
    
    expect(window.alert).toHaveBeenCalledWith('Por favor completa todos los campos');
    expect(mockOnCreate).not.toHaveBeenCalled();
  });
});
