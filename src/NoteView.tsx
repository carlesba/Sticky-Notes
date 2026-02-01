import type { Color } from "./Notes";
import { setNoteContent, useNoteStore } from "./useNotesStore";

const colorClasses: Record<Color, string> = {
  yellow: "bg-amber-100",
  blue: "bg-sky-100",
};

export const focusOnNote = (id: string) => {
  const element = document.querySelector<HTMLTextAreaElement>(
    `[data-noteid="${id}"] textarea`,
  );
  element?.focus();
};

export function NoteView(props: { id: string }) {
  const note = useNoteStore((s) => s.noteFromId(props.id));
  return (
    <div
      data-noteid={props.id}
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
        onChange={(e) => setNoteContent(props.id, e.target.value)}
        onClick={(event) => {
          event.stopPropagation();
        }}
      />
    </div>
  );
}
