import { useState } from "react";
import { useTitle } from "../hooks";

export default function TitleDemo() {
  const [text, setText] = useState("");
  useTitle(text || "React Hooks Playground");

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Title Demo</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Change page title..."
        className="px-3 py-2 border rounded"
      />
      <p className="mt-4">Current Title: {text || "React Hooks Playground"}</p>
    </div>
  );
}
