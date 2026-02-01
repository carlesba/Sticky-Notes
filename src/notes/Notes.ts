import type { Point, Size } from "@/Geometry";

export type Color = "yellow" | "blue";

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
