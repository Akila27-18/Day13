export default function DemoCard({ title, children }) {
  return (
    <div className="max-w-xl mx-auto bg-gray-100 dark:bg-gray-800 p-6 rounded-2xl shadow-md mb-6">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <div>{children}</div>
    </div>
  );
}
