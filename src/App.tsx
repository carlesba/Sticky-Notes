import "./index.css";
import { StickyNotes } from "./StickyNotes";

export function App() {
  return (
    <div className="h-screen flex flex-col gap-2">
      <h1 className="mx-2 font-bold text-xl flex items-center">Sticky Notes</h1>
      <div className="relative overflow-hidden flex-1 min-h-0">
        <StickyNotes />
      </div>
    </div>
  );
}

export default App;
