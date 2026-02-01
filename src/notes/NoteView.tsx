import { useRef } from "react";
import type { Color } from "./Notes";
import { useGetNotesStore, useSelectNoteStore } from "./useNotesStore";
import { NoteResize } from "./NoteResize";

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
  const note = useSelectNoteStore((s) => s.noteFromId(props.id));
  const store = useGetNotesStore();
  const elRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={elRef}
      data-noteid={props.id}
      className={`absolute p-4 shadow-md ${colorClasses[note.color]}`}
      onClick={(e) => {
        e.stopPropagation();
      }}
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
        onChange={(e) => store.setContent(props.id, e.target.value)}
      />
      <NoteResize
        width={note.frame.size.width}
        height={note.frame.size.height}
        onResizeMove={(e) => {
          if (elRef.current) {
            elRef.current.style.width = `${e.width}px`;
            elRef.current.style.minHeight = `${e.height}px`;
          }
        }}
        onResizeDone={(e) => {
          store.resizeNote(props.id, e);
        }}
      />
    </div>
  );
}
