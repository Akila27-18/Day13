import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"; // ✅ this should point to components/Navbar.jsx
import {
  Home,
  CounterDemo,
  ToggleDemo,
  LocalStorageDemo,
  FetchDemo,
  InputDemo,
  DebounceDemo,
  PreviousDemo,
  HoverDemo,
  TitleDemo,
  TimeoutDemo,
  ClipboardDemo,
  MediaQueryDemo,
  OnlineStatusDemo,
  GeolocationDemo,
  ThemeDemo,
} from "./components";

function App() {
  return (
    <div className="min-h-screen bg-black text-white dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <Router>
        <Navbar />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/counter" element={<CounterDemo />} />
            <Route path="/toggle" element={<ToggleDemo />} />
            <Route path="/localstorage" element={<LocalStorageDemo />} />
            <Route path="/fetch" element={<FetchDemo />} />
            <Route path="/input" element={<InputDemo />} />
            <Route path="/debounce" element={<DebounceDemo />} />
            <Route path="/previous" element={<PreviousDemo />} />
            <Route path="/hover" element={<HoverDemo />} />
            <Route path="/title" element={<TitleDemo />} />
            <Route path="/timeout" element={<TimeoutDemo />} />
            <Route path="/clipboard" element={<ClipboardDemo />} />
            <Route path="/mediaquery" element={<MediaQueryDemo />} />
            <Route path="/onlinestatus" element={<OnlineStatusDemo />} />
            <Route path="/geolocation" element={<GeolocationDemo />} />
            <Route path="/theme" element={<ThemeDemo />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
