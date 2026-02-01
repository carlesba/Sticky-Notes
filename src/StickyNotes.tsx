import { generateId } from "./Id";
import { NotesBoard } from "./NotesBoard";
import { NoteView } from "./NoteView";
import { createNote, useNoteStore } from "./useNotesStore";

export function StickyNotes() {
  const ids = useNoteStore((s) => s.ids);
  return (
    <NotesBoard
      onCreateNote={(position) => {
        const id = generateId();
        createNote(id, position);
      }}
    >
      {ids.map((id) => (
        <NoteView key={id} id={id} />
      ))}
    </NotesBoard>
  );
}
