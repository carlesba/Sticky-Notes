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
      // avoid accidental moves
      if (dx < 3 && dy < 3) return;
      dragging.current = true;
    }
    const dx = e.clientX - originRef.current.x;
    const dy = e.clientY - originRef.current.y;
    deltaRef.current = { x: dx, y: dy };
    store.drag({ x: e.clientX, y: e.clientY });
    if (elRef.current) {
      // update position without re-render
      // using 3d to boosts performance
      elRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0px)`;
    }
  }, []);

  const onMouseUp = useCallback(() => {
    if (elRef.current) {
      // reset to initial position
      elRef.current.style.transform = "translate3d(0px, 0px, 0px)";
    }
    if (dragging.current) {
      const areaId = store.hoveredDropAreaId;
      // report onDrop callback
      onDropRef.current(deltaRef.current, areaId);
    }
    // cleanup refs
    dragging.current = false;
    deltaRef.current = { x: 0, y: 0 };
    // report drop to store for cleanup
    store.drop();
    // cleanup listeners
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
      // unregister callbacks in case of onmount
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove, onMouseUp]);

  return (
    <div
      ref={elRef}
      onMouseDown={onMouseDown}
      className="cursor-grab active:cursor-grabbing"
    >
      {props.children}
    </div>
  );
};
