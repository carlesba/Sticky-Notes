import { createContext, useContext, useRef, useSyncExternalStore } from "react";
import { NotesStore } from "./NotesStore";

export const NotesStoreContext = createContext<NotesStore | null>(null);

export function useGetNotesStore() {
  const store = useContext(NotesStoreContext);
  if (!store) throw new Error("NotesStoreContext not provided");
  return store;
}

export function useSelectNoteStore<T>(selector: (store: NotesStore) => T) {
  const store = useGetNotesStore();
  const prev = useRef<T>(undefined as T);
  return useSyncExternalStore(store.subscribe, () => {
    const next = selector(store);
    if (Object.is(prev.current, next)) return prev.current as T;
    prev.current = next;
    return next;
  });
}
