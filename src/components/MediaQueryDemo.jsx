import { useMediaQuery } from "../hooks";

export default function MediaQueryDemo() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">MediaQuery Demo</h1>
      <p>{isMobile ? "Mobile view" : "Desktop view"}</p>
    </div>
  );
}
