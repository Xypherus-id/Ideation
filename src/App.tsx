import { useState, useEffect } from 'react';
import { Note } from './types/note';
import { getNotes, addNote, updateNote, deleteNote } from './utils/storage';
import { NoteForm } from './components/NoteForm';
import { NoteCard } from './components/NoteCard';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setNotes(getNotes());
  }, []);

  const handleSaveNote = (noteData: { title: string; content: string }) => {
    if (editingNote) {
      const updated = updateNote(editingNote.id, noteData);
      if (updated) {
        setNotes(getNotes());
        setEditingNote(null);
        setShowForm(false);
      }
    } else {
      addNote(noteData);
      setNotes(getNotes());
      setShowForm(false);
    }
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleDeleteNote = (id: string) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(id);
      setNotes(getNotes());
    }
  };

  const handleCancel = () => {
    setEditingNote(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Ideation Space</h1>
          <p className="text-gray-600">Capture your thoughts, organize your ideas</p>
        </div>

        {/* Add Note Button */}
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg"
          >
            + New Idea
          </button>
        )}

        {/* Note Form */}
        {showForm && (
          <NoteForm
            onSave={handleSaveNote}
            onCancel={handleCancel}
            editingNote={editingNote}
          />
        )}

        {/* Notes Grid */}
        {notes.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <svg
                className="mx-auto h-24 w-24"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <p className="text-gray-500 text-lg">No ideas yet. Start by creating your first note!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEditNote}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
