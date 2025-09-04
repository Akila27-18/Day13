import { useCounter } from "../hooks";

export default function CounterDemo() {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Counter Demo</h1>
      <p className="text-xl mb-4">Count: {count}</p>
      <div className="flex gap-4 justify-center">
        <button
          onClick={increment}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
