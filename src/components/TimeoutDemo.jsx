import { useTimeout } from "../hooks";

export default function TimeoutDemo() {
  const [message, setMessage] = useState("Waiting...");
  
  useTimeout(() => setMessage("Hello after 3s!"), 3000);

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Timeout Demo</h1>
      <p>{message}</p>
    </div>
  );
}
