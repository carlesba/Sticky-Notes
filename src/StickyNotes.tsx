import { DragElement } from "./dnd";
import { generateId } from "./Id";
import { NotesBoard } from "./NotesBoard";
import { NoteView, focusOnNote } from "./NoteView";
import { createNote, moveNote, useNoteStore } from "./useNotesStore";

export function StickyNotes() {
  const ids = useNoteStore((s) => s.ids);
  return (
    <NotesBoard
      onCreateNote={(position) => {
        const id = generateId();
        createNote(id, position);
        setTimeout(() => {
          focusOnNote(id);
        }, 200);
      }}
    >
      {ids.map((id) => (
        <DragElement
          key={id}
          id={id}
          onDrop={(delta) => {
            moveNote(id, delta);
          }}
        >
          <NoteView key={id} id={id} />
        </DragElement>
      ))}
    </NotesBoard>
  );
}
