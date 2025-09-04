import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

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

export default function ResponsiveNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-purple-600 shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center py-3">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-white hover:text-gray-200 transition"
        >
          Hooks Playground
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-wrap gap-4">
          {demos.map((demo) => (
            <NavLink
              key={demo.path}
              to={demo.path}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors duration-200 ${
                  isActive
                    ? "bg-white text-blue-700"
                    : "text-white hover:bg-blue-700 hover:text-gray-200"
                }`
              }
            >
              {demo.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2 bg-blue-600">
          {demos.map((demo) => (
            <NavLink
              key={demo.path}
              to={demo.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors duration-200 ${
                  isActive
                    ? "bg-white text-blue-700"
                    : "text-white hover:bg-blue-700 hover:text-gray-200"
                }`
              }
            >
              {demo.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
