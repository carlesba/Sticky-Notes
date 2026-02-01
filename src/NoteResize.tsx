import { useCallback, useRef } from "react";

const MIN_WIDTH = 150;
const MIN_HEIGHT = 100;

export function NoteResize(props: {
  height: number;
  width: number;
  onResizeMove: (e: { width: number; height: number }) => void;
  onResizeDone: (e: { width: number; height: number }) => void;
}) {
  const originRef = useRef({ x: 0, y: 0 });
  const sizeRef = useRef({ width: 0, height: 0 });
  const heightRef = useRef(props.height);
  const widthRef = useRef(props.width);

  const onResizeMoveRef = useRef(props.onResizeMove);
  onResizeMoveRef.current = props.onResizeMove;

  const onResizeDoneRef = useRef(props.onResizeDone);
  onResizeDoneRef.current = props.onResizeDone;

  const onResizeMove = useCallback((e: MouseEvent) => {
    const dx = e.clientX - originRef.current.x;
    const dy = e.clientY - originRef.current.y;
    const width = Math.max(MIN_WIDTH, sizeRef.current.width + dx);
    const height = Math.max(MIN_HEIGHT, sizeRef.current.height + dy);
    widthRef.current = width;
    heightRef.current = height;
    onResizeMoveRef.current({ width, height });
  }, []);

  const onResizeDone = useCallback(() => {
    const width = widthRef.current;
    const height = heightRef.current;
    onResizeDoneRef.current({ width, height });
    document.removeEventListener("mousemove", onResizeMove);
    document.removeEventListener("mouseup", onResizeDone);
  }, [onResizeMove]);

  const onResizeStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    originRef.current = { x: e.clientX, y: e.clientY };
    sizeRef.current = {
      width: props.width,
      height: props.height,
    };
    document.addEventListener("mousemove", onResizeMove);
    document.addEventListener("mouseup", onResizeDone);
  };

  return (
    <div
      onMouseDown={onResizeStart}
      className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize opacity-30 hover:opacity-60"
    >
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M14 14H10L14 10V14ZM14 7L7 14H10L14 10V7Z" />
      </svg>
    </div>
  );
}
