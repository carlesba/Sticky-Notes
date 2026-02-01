import { useRef, useEffect, useState, type ReactNode } from "react";
import { store } from "./store";

export const DropArea = (props: {
  id: string;
  width: string | number;
  height: string | number;
  children?: ReactNode;
  snapDistance?: number;
  onActiveChange?: (active: boolean) => void;
}) => {
  const elRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const wasOverRef = useRef(false);
  const wasActiveRef = useRef(false);

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      const el = elRef.current;
      const isActive = !!store.activeId;

      if (isActive !== wasActiveRef.current) {
        wasActiveRef.current = isActive;
        props.onActiveChange?.(isActive);
      }

      if (!el || !store.activeId) {
        if (wasOverRef.current) {
          wasOverRef.current = false;
          store.leaveDropArea(props.id);
        }
        setHovering(false);
        return;
      }

      const cursor = store.cursor;
      if (!cursor) {
        if (wasOverRef.current) {
          wasOverRef.current = false;
          store.leaveDropArea(props.id);
        }
        setHovering(false);
        return;
      }

      const rect = el.getBoundingClientRect();
      const m = props.snapDistance ?? 0;
      const isOver =
        cursor.x >= rect.left - m &&
        cursor.x <= rect.right + m &&
        cursor.y >= rect.top - m &&
        cursor.y <= rect.bottom + m;

      if (isOver && !wasOverRef.current) {
        wasOverRef.current = true;
        store.enterDropArea(props.id);
      } else if (!isOver && wasOverRef.current) {
        wasOverRef.current = false;
        store.leaveDropArea(props.id);
      }

      setHovering(isOver);
    });

    return unsubscribe;
  }, [props.id, props.onActiveChange]);

  return (
    <div
      ref={elRef}
      className={`border-2 border-dashed transition-colors ${
        hovering
          ? "border-blue-400 bg-blue-50"
          : "border-gray-300 bg-transparent"
      }`}
      style={{
        width: props.width,
        height: props.height,
      }}
    >
      {props.children}
    </div>
  );
};
