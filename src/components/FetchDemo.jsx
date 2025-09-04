import { useFetch } from "../hooks";

export default function FetchDemo() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/todos/1");

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Fetch Demo</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error!</p>}
      {data && (
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded">{JSON.stringify(data, null, 2)}</pre>
      )}
    </div>
  );
}
