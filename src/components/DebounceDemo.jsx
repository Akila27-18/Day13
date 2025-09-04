import { useState } from "react";
import { useDebounce } from "../hooks";

export default function DebounceDemo() {
  const [text, setText] = useState("");
  const debouncedText = useDebounce(text, 500);

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Debounce Demo</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        className="px-3 py-2 border rounded"
      />
      <p className="mt-4">Debounced Value: {debouncedText}</p>
    </div>
  );
}
