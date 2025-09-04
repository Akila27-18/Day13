import { useLocalStorage } from "../hooks";

export default function LocalStorageDemo() {
  const [name, setName] = useLocalStorage("name", "");

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">LocalStorage Demo</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="px-3 py-2 border rounded"
        placeholder="Type your name"
      />
      <p className="mt-4">Stored Value: {name}</p>
    </div>
  );
}
