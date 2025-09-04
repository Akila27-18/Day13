import { useState } from "react";
import { usePrevious } from "../hooks";

export default function PreviousDemo() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Previous Demo</h1>
      <p>Current: {count}</p>
      <p>Previous: {prevCount ?? "-"}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 mt-2"
      >
        Increment
      </button>
    </div>
  );
}
