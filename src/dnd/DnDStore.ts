import type { Point } from "@/Geometry";

type Listener = () => void;

export class DnDStore {
  private _activeId: string | undefined;
  // cursor position enables hit-testing the drop area
  private _cursor: Point | undefined;
  private _dropped = false;
  private _hoveredDropAreaId: string | undefined;

  private listeners = new Set<Listener>();

  // PubSub
  subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };

  private emitChange() {
    this.listeners.forEach((l) => l());
  }

  // Readers
  get activeId() {
    return this._activeId;
  }
  get cursor() {
    return this._cursor;
  }
  get dropped() {
    return this._dropped;
  }
  get hoveredDropAreaId() {
    return this._hoveredDropAreaId;
  }

  // Drop area tracking
  enterDropArea(id: string) {
    this._hoveredDropAreaId = id;
    this.emitChange();
  }
  leaveDropArea(id: string) {
    if (this._hoveredDropAreaId === id) {
      this._hoveredDropAreaId = undefined;
      this.emitChange();
    }
  }

  // Actions
  startDrag(params: { id: string; cursor: Point }) {
    this._activeId = params.id;
    this._cursor = params.cursor;
    this._dropped = false;
    this.emitChange();
  }
  drag(cursor: Point) {
    this._cursor = cursor;
    this.emitChange();
  }
  drop() {
    this._dropped = true;
    this.emitChange();
    this._activeId = undefined;
    this._cursor = undefined;
    this._dropped = false;
    this._hoveredDropAreaId = undefined;
    this.emitChange();
  }
}
