import { generateId } from "./Id";
import { useNotesState } from "./useNotesState";

export function StickyNotes() {
  const notesState = useNotesState(generateId);
  return (
    <div
      className="h-full w-full bg-gray-200 p-3"
      onDoubleClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        notesState.create({ x, y });
        console.log("Position relative to container:", { x, y });
      }}
    >
      <p className="text-gray-400 text-base select-none">
        Double-click anyware to create a note
      </p>

      {notesState.ids.map((id) => {
        const note = notesState.fromId(id)!;
        return (
          <div
            key={id}
            style={{
              position: "absolute",
              top: note.frame.position.y,
              left: note.frame.position.x,
              width: note.frame.size.width,
              height: note.frame.size.height,
              backgroundColor: note.color,
            }}
          >
            {id}
          </div>
        );
      })}
    </div>
  );
}
