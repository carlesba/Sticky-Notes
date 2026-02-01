import { DragElement } from "../dnd";
import { generateId } from "@/Id";
import { NotesBoard } from "./NotesBoard";
import { NoteView, focusOnNote } from "./NoteView";
import { TrashArea } from "./TrashArea";
import { useGetNotesStore, useSelectNoteStore } from "./useNotesStore";

export function StickyNotes() {
  const ids = useSelectNoteStore((s) => s.ids);
  const store = useGetNotesStore();
  return (
    <NotesBoard
      onCreateNote={(position) => {
        const id = generateId();
        store.addNote(id, position);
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
              store.removeNote(id);
            } else {
              store.moveNote(id, delta);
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
