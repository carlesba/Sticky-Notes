import { useState, useCallback } from "react";
import { DropArea } from "../dnd";

export const TrashArea = () => {
  const [visible, setVisible] = useState(false);

  const onActiveChange = useCallback((active: boolean) => {
    setVisible(active);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 transition-all">
      <DropArea
        id="trash"
        width="100%"
        height={100}
        snapDistance={50}
        onActiveChange={onActiveChange}
      >
        <div className="flex items-center justify-center w-full h-full text-lg text-gray-500 select-none">
          {visible ? "Drop here to delete" : "Trash Area"}
        </div>
      </DropArea>
    </div>
  );
};
