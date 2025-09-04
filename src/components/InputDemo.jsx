import { useInput } from "../hooks";

export default function InputDemo() {
  const name = useInput("");

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Input Demo</h1>
      <input
        value={name.value}
        onChange={name.onChange}
        className="px-3 py-2 border rounded"
        placeholder="Type something..."
      />
      <p className="mt-4">You typed: {name.value}</p>
    </div>
  );
}
