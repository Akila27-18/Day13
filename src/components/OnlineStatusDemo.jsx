import { useOnlineStatus } from "../hooks";

export default function OnlineStatusDemo() {
  const online = useOnlineStatus();

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4">Online Status Demo</h1>
      <p>{online ? "You are online ✅" : "You are offline ❌"}</p>
    </div>
  );
}
