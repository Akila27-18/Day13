import { useHover } from "../hooks";

export default function HoverDemo() {
  const [isHovered, ref] = useHover();

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Hover Demo</h1>
      <div
        ref={ref}
        className={`p-10 rounded ${isHovered ? "bg-green-500 text-white" : "bg-gray-200"}`}
      >
        {isHovered ? "Hovered!" : "Hover over me"}
      </div>
    </div>
  );
}
