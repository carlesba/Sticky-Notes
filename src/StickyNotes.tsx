import { generateId } from "./Id";
import type { Color, Note } from "./Notes";
import { useNotesState } from "./useNotesState";

const colorClasses: Record<Color, string> = {
  yellow: "bg-amber-100",
  blue: "bg-sky-100",
};

function DisplayNote({
  note,
  onContentChange,
}: {
  note: Note;
  onContentChange: (content: string) => void;
}) {
  return (
    <div
      className={`absolute p-4 shadow-md ${colorClasses[note.color]}`}
      style={{
        top: note.frame.position.y,
        left: note.frame.position.x,
        width: note.frame.size.width,
        minHeight: note.frame.size.height,
      }}
    >
      <textarea
        className="w-full h-full min-h-full bg-transparent resize-none outline-none p-2 field-sizing-content"
        value={note.content}
        onChange={(e) => onContentChange(e.target.value)}
      />
    </div>
  );
}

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
          <DisplayNote
            key={id}
            note={note}
            onContentChange={(content) => notesState.setContent(id, content)}
          />
        );
      })}
    </div>
  );
}
