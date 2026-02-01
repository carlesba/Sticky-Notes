import "./index.css";
import { NotesStore } from "./NotesStore";
import { NotesStoreContext } from "./useNotesStore";
import { StickyNotes } from "./StickyNotes";

const store = new NotesStore();

export function App() {
  return (
    <NotesStoreContext value={store}>
      <div className="h-screen flex flex-col gap-2">
        <h1 className="mx-2 font-bold text-xl flex items-center">
          Sticky Notes
        </h1>
        <div className="relative overflow-hidden flex-1 min-h-0">
          <StickyNotes />
        </div>
      </div>
    </NotesStoreContext>
  );
}

export default App;
