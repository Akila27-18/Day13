import { useToggle } from "../hooks";

export default function ToggleDemo() {
  const [isOn, toggle] = useToggle(false);

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Toggle Demo</h1>
      <p className="mb-4">State: {isOn ? "ON" : "OFF"}</p>
      <button
        onClick={toggle}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Toggle
      </button>
    </div>
  );
}
