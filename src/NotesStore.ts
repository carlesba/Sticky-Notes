import type { Color, Note } from "./Notes";
import type { Point, Size } from "./Geometry";

const DEFAULT_DIMENSIONS: Size = {
  width: 300,
  height: 200,
};

type Listener = () => void;

export class NotesStore {
  private _notes = new Map<string, Note>();
  private _ids: string[] = [];
  private listeners = new Set<Listener>();
  private _currentColor: Color = "yellow";

  // PubSub
  subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private emitChange() {
    this.listeners.forEach((l) => l());
  }

  // Readers
  get ids() {
    return this._ids;
  }
  get currentColor() {
    return this._currentColor;
  }
  get notes() {
    return this._notes;
  }

  toJSON(): Note[] {
    return this._ids.map((id) => this._notes.get(id)!);
  }

  load(notes: Note[]) {
    this._notes = new Map(notes.map((n) => [n.id, n]));
    this._ids = notes.map((n) => n.id);
    this.emitChange();
  }

  noteFromId(id: string) {
    const note = this.notes.get(id);
    if (!note) {
      throw new Error("cannot find note");
    }
    return note;
  }

  // Actions
  private updateNote(id: string, fn: (n: Note) => Note) {
    const item = this._notes.get(id);
    if (item) {
      const updated = fn(item);
      this._notes = new Map(this._notes).set(id, updated);
      this.emitChange();
    }
  }

  addNote(id: string, position: Point) {
    const newNote: Note = {
      id,
      frame: {
        zindex: this._ids.length,
        size: DEFAULT_DIMENSIONS,
        position,
      },
      content: "",
      color: this._currentColor,
    };

    this._ids = [...this._ids, id];
    this._notes = new Map(this._notes).set(id, newNote);

    this.emitChange();
  }
  removeNote(id: string) {
    this._ids = this._ids.filter((i) => i !== id);
    this._notes = new Map(this._notes);
    this._notes.delete(id);
    this.emitChange();
  }

  setCurrentColor(color: Color) {
    this._currentColor = color;
    this.emitChange();
  }

  setColor(id: string, color: Color) {
    this._currentColor = color;
    this.updateNote(id, (n) => ({ ...n, color }));
  }

  setContent(id: string, content: string) {
    this.updateNote(id, (n) => ({ ...n, content }));
  }

  resizeNote(id: string, size: Size) {
    this.updateNote(id, (n) => ({
      ...n,
      frame: { ...n.frame, size },
    }));
  }

  moveNote(id: string, delta: Point) {
    this.updateNote(id, (n) => ({
      ...n,
      frame: {
        ...n.frame,
        position: {
          x: n.frame.position.x + delta.x,
          y: n.frame.position.y + delta.y,
        },
      },
    }));
  }
}
