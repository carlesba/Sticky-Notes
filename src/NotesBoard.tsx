import type { ReactNode } from "react";
import { generateId } from "./Id";
import { createNote } from "./useNotesStore";
import type { Point } from "./Notes";

export function NotesBoard(props: {
  children: ReactNode[];
  onCreateNote: (position: Point) => void;
}) {
  return (
    <div
      className="h-full w-full bg-gray-200 p-3"
      onDoubleClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const id = generateId();

        createNote(id, { x, y });
      }}
    >
      <p className="text-gray-400 text-base select-none">
        Double-click anywhere to create a note
      </p>

      {props.children}
    </div>
  );
}
