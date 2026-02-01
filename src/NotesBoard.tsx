import type { ReactNode } from "react";
import type { Point } from "./Geometry";

export function NotesBoard(props: {
  children: ReactNode[];
  onCreateNote: (position: Point) => void;
}) {
  return (
    <div
      className="h-full w-full bg-gray-200 p-3"
      onDoubleClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        props.onCreateNote({ x, y });
      }}
    >
      <p className="text-gray-400 text-base select-none">
        Double-click anywhere to create a note
      </p>

      {props.children}
    </div>
  );
}
