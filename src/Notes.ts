export type Color = "yellow" | "blue";

export type Point = { x: number; y: number };

export type Size = {
  width: number;
  height: number;
};

export type NoteFrame = {
  position: Point;
  size: Size;
  zindex: number;
};

export type Note = {
  id: string;
  frame: NoteFrame;
  color: Color;
  content: string;
};
