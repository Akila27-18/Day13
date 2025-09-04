import { useState } from "react";
import { useClipboard } from "../hooks";

export default function ClipboardDemo() {
  const { copy } = useClipboard();
  const [text, setText] = useState("");
  const [success, setSuccess] = useState(false);

  const handleCopy = async () => {
    const result = await copy(text);
    setSuccess(result);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Clipboard Demo</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        className="px-3 py-2 border rounded"
      />
      <button
        onClick={handleCopy}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 ml-2"
      >
        Copy
      </button>
      {success && <p className="mt-2 text-green-500">Copied!</p>}
    </div>
  );
}
