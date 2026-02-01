import { DragElement } from "./dnd";
import { generateId } from "./Id";
import { NotesBoard } from "./NotesBoard";
import { NoteView, focusOnNote } from "./NoteView";
import { TrashArea } from "./TrashArea";
import { createNote, moveNote, removeNote, useNoteStore } from "./useNotesStore";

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
          onDrop={(delta, droppedOnAreaId) => {
            if (droppedOnAreaId === "trash") {
              removeNote(id);
            } else {
              moveNote(id, delta);
            }
          }}
        >
          <NoteView key={id} id={id} />
        </DragElement>
      ))}
      <TrashArea />
    </NotesBoard>
  );
}
