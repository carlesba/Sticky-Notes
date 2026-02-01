import { useRef, useSyncExternalStore } from "react";
import { NotesStore } from "./NotesStores";
import type { Color } from "./Notes";
import type { Point, Size } from "./Geometry";

const store = new NotesStore();

export function useNoteStore<T>(selector: (store: NotesStore) => T) {
  const prev = useRef<T>(undefined as T);
  return useSyncExternalStore(store.subscribe, () => {
    const next = selector(store);
    if (Object.is(prev.current, next)) return prev.current as T;
    prev.current = next;
    return next;
  });
}

export const createNote = (id: string, position: Point) =>
  store.addNote(id, position);

export const removeNote = (id: string) => store.removeNote(id);

export const setNoteContent = (id: string, content: string) =>
  store.setContent(id, content);

export const setNoteColor = (id: string, color: Color) =>
  store.setColor(id, color);

export const resizeNote = (id: string, size: Size) =>
  store.resizeNote(id, size);

export const moveNote = (id: string, delta: Point) =>
  store.moveNote(id, delta);
