import { Note } from '../types/note';

const STORAGE_KEY = 'ideation-notes';

export const getNotes = (): Note[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const notes = JSON.parse(stored);
    return notes.map((note: Note) => ({
      ...note,
      createdAt: new Date(note.createdAt),
      updatedAt: new Date(note.updatedAt),
    }));
  } catch (error) {
    console.error('Error loading notes:', error);
    return [];
  }
};

export const saveNotes = (notes: Note[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Error saving notes:', error);
  }
};

export const addNote = (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note => {
  const notes = getNotes();
  const newNote: Note = {
    ...note,
    id: crypto.randomUUID(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  notes.unshift(newNote);
  saveNotes(notes);
  return newNote;
};

export const updateNote = (id: string, updates: Partial<Omit<Note, 'id' | 'createdAt'>>): Note | null => {
  const notes = getNotes();
  const index = notes.findIndex(note => note.id === id);

  if (index === -1) return null;

  notes[index] = {
    ...notes[index],
    ...updates,
    updatedAt: new Date(),
  };

  saveNotes(notes);
  return notes[index];
};

export const deleteNote = (id: string): boolean => {
  const notes = getNotes();
  const filtered = notes.filter(note => note.id !== id);

  if (filtered.length === notes.length) return false;

  saveNotes(filtered);
  return true;
};
