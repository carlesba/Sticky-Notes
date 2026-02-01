import type { Color } from "./Notes";
import { useGetNotesStore, useSelectNoteStore } from "./useNotesStore";

const colors: { value: Color; bg: string }[] = [
  { value: "yellow", bg: "bg-amber-300" },
  { value: "blue", bg: "bg-sky-300" },
];

export function ColorPicker() {
  const currentColor = useSelectNoteStore((s) => s.currentColor);
  const store = useGetNotesStore();

  return (
    <div className="flex gap-1">
      {colors.map(({ value, bg }) => (
        <button
          key={value}
          onClick={() => store.setCurrentColor(value)}
          className={`w-6 h-6 rounded-full ${bg} ${
            currentColor === value
              ? "ring-2 ring-offset-1 ring-gray-500"
              : ""
          }`}
        />
      ))}
    </div>
  );
}
