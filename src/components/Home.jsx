import { Link } from "react-router-dom";

const demos = [
  { path: "/counter", label: "Counter" },
  { path: "/toggle", label: "Toggle" },
  { path: "/localstorage", label: "Local Storage" },
  { path: "/fetch", label: "Fetch" },
  { path: "/input", label: "Input" },
  { path: "/debounce", label: "Debounce" },
  { path: "/previous", label: "Previous" },
  { path: "/hover", label: "Hover" },
  { path: "/title", label: "Title" },
  { path: "/timeout", label: "Timeout" },
  { path: "/clipboard", label: "Clipboard" },
  { path: "/mediaquery", label: "Media Query" },
  { path: "/onlinestatus", label: "Online Status" },
  { path: "/geolocation", label: "Geolocation" },
  { path: "/theme", label: "Theme" },
];

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-extrabold mb-4 text-center text-gray-900 dark:text-white">
        🚀 React Custom Hooks Playground
      </h1>
      <p className="text-center text-gray-600 dark:text-gray-300 mb-10">
        Explore different React custom hooks with interactive demos.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {demos.map((demo) => (
          <Link
            key={demo.path}
            to={demo.path}
            className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300"
          >
            <h2 className="text-xl font-semibold mb-2">{demo.label}</h2>
            <p className="text-gray-500 dark:text-gray-300 text-sm">
              Click to explore the {demo.label} demo
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
