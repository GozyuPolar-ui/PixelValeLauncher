import { Minus, X } from "lucide-react";

export default function TitleBar() {
  return (
    <header
      className="w-full h-12 px-4 flex items-center justify-end absolute top-0 left-0 right-0 z-50"
      style={{ WebkitAppRegion: "drag" }}
    >
      <div className="flex gap-2" style={{ WebkitAppRegion: "no-drag" }}>
        <button
          onClick={() => window.electronAPI?.minimizeWindow()}
          className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded transition-colors text-white/80"
        >
          <Minus size={18} />
        </button>
        <button
          onClick={() => window.electronAPI?.closeWindow()}
          className="w-8 h-8 flex items-center justify-center hover:bg-error rounded transition-colors text-white/80 hover:text-white"
        >
          <X size={18} />
        </button>
      </div>
    </header>
  );
}