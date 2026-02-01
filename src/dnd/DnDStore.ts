import type { Point } from "@/Geometry";

type Listener = () => void;

export class DnDStore {
  private _activeId: string | undefined;
  private _position: Point | undefined;

  private listeners = new Set<Listener>();

  // PubSub
  subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private emitChange() {
    this.listeners.forEach((l) => l());
  }

  // Readers
  get activeId() {
    return this._activeId;
  }
  get position() {
    return this._position;
  }

  // Actions
  startDrag(params: { id: string; position: Point }) {
    this._activeId = params.id;
    this._position = params.position;
    this.emitChange();
  }
  drag(position: Point) {
    this._position = position;
    this.emitChange();
  }
  drop() {
    this._activeId = undefined;
    this._position = undefined;
    this.emitChange();
  }
}
