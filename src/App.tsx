import "./index.css";
import { NotesStore } from "./NotesStore";
import { NotesStoreContext } from "./useNotesStore";
import { ColorPicker } from "./ColorPicker";
import { StickyNotes } from "./StickyNotes";

const STORAGE_KEY = "sticky-notes";

const store = new NotesStore();

// Load from localStorage
const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  try {
    store.load(JSON.parse(saved));
  } catch {
    // ignore corrupt data
  }
}

let saveTimer: ReturnType<typeof setTimeout> | undefined;
store.subscribe(() => {
  clearTimeout(saveTimer);
  // prevent hitting localstorage in excess
  saveTimer = setTimeout(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.toJSON()));
  }, 500);
});

export function App() {
  return (
    <NotesStoreContext value={store}>
      <div className="h-screen flex flex-col gap-2">
        <div className="flex justify-between items-center px-4">
          <h1 className="mx-2 font-bold text-xl flex items-center gap-3">
            Sticky Notes
          </h1>
          <ColorPicker />
        </div>
        <div className="relative overflow-hidden flex-1 min-h-0">
          <StickyNotes />
        </div>
      </div>
    </NotesStoreContext>
  );
}

export default App;
