import { useTheme } from "../hooks";

export default function ThemeDemo() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Theme Demo</h1>
      <p className="mb-4">Current theme: {theme}</p>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
      >
        Toggle Theme
      </button>
    </div>
  );
}
