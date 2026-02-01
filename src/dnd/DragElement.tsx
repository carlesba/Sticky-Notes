import { useRef, useEffect, useCallback, type ReactNode } from "react";
import type { Point } from "@/Geometry";
import { store } from "./store";

export const DragElement = (props: {
  id: string;
  children: ReactNode;
  onDrop: (delta: Point, droppedOnAreaId: string | undefined) => void;
}) => {
  const originRef = useRef({ x: 0, y: 0 });
  const deltaRef = useRef({ x: 0, y: 0 });
  const elRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const onDropRef = useRef(props.onDrop);
  onDropRef.current = props.onDrop;

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!dragging.current) {
      const dx = Math.abs(e.clientX - originRef.current.x);
      const dy = Math.abs(e.clientY - originRef.current.y);
      if (dx < 3 && dy < 3) return;
      dragging.current = true;
    }
    const dx = e.clientX - originRef.current.x;
    const dy = e.clientY - originRef.current.y;
    deltaRef.current = { x: dx, y: dy };
    store.drag({ x: e.clientX, y: e.clientY });
    if (elRef.current) {
      elRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
    }
  }, []);

  const onMouseUp = useCallback(() => {
    if (elRef.current) {
      elRef.current.style.transform = "";
    }
    if (dragging.current) {
      const areaId = store.hoveredDropAreaId;
      onDropRef.current(deltaRef.current, areaId);
    }
    dragging.current = false;
    deltaRef.current = { x: 0, y: 0 };
    store.drop();
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
  }, [onMouseMove]);

  const onMouseDown = (e: React.MouseEvent) => {
    originRef.current = { x: e.clientX, y: e.clientY };
    dragging.current = false;
    store.startDrag({ id: props.id, cursor: { x: e.clientX, y: e.clientY } });
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  useEffect(() => {
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove, onMouseUp]);

  return (
    <div ref={elRef} onMouseDown={onMouseDown} className="cursor-grab active:cursor-grabbing">
      {props.children}
    </div>
  );
};
