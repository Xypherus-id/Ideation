import { Note } from '../types/note';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export const NoteCard = ({ note, onEdit, onDelete }: NoteCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-800 flex-1">{note.title}</h3>
        <div className="flex gap-2 ml-2">
          <button
            onClick={() => onEdit(note)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Delete
          </button>
        </div>
      </div>

      <p className="text-gray-600 whitespace-pre-wrap mb-3">{note.content}</p>

      {note.keywords && note.keywords.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {note.keywords.map((keyword, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
            >
              {keyword}
            </span>
          ))}
        </div>
      )}

      {note.category && (
        <div className="text-xs text-gray-500">
          Category: <span className="font-medium">{note.category}</span>
        </div>
      )}

      <div className="text-xs text-gray-400 mt-2">
        {new Date(note.updatedAt).toLocaleDateString()} at{' '}
        {new Date(note.updatedAt).toLocaleTimeString()}
      </div>
    </div>
  );
};
