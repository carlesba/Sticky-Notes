import { useState } from "react";
import { type Color, type Note } from "./Notes";
import type { Point, Size } from "./Geometry";
import { type IdGenerator } from "./Id";

const DEFAULT_DIMENSIONS: Size = {
  width: 300,
  height: 200,
};

export const useNotesState = (idGenerator: IdGenerator) => {
  const [ids, setIds] = useState<string[]>([]);
  const [notes, setNotes] = useState(() => new Map<string, Note>());

  const [currentColor, setCurrentColor] = useState<Color>("yellow");

  const updateNote = (id: string, updateFn: (n: Note) => Note) => {
    setNotes((prev) => {
      const next = new Map(prev);
      const target = prev.get(id);
      if (!target) throw new Error("[updateNote] can't find note " + id);
      const updatedTarget = updateFn(target);
      next.set(id, updatedTarget);
      return next;
    });
  };

  return {
    ids,
    fromId: (id: string) => notes.get(id),
    create(position: Point) {
      const id = idGenerator();
      const newNote: Note = {
        id,
        frame: {
          zindex: ids.length,
          size: DEFAULT_DIMENSIONS,
          position,
        },
        color: currentColor,
        content: "",
      };

      setIds((i) => i.concat(id));
      setNotes((prev) => {
        const next = new Map(prev);
        next.set(id, newNote);
        return next;
      });
    },

    setColor(id: string, color: Color) {
      setCurrentColor(color);
      updateNote(id, (n) => ({ ...n, color }));
    },

    setContent(id: string, content: string) {
      updateNote(id, (n) => ({ ...n, content }));
    },
  };
};
