import { Minus, X, Target } from "lucide-react";
import { FaDiscord, FaYoutube, FaGithub } from "react-icons/fa";

export default function RightIconBar() {
  return (
    <div className="absolute top-0 right-0 z-50 flex flex-col items-center" style={{ WebkitAppRegion: "no-drag" }}>
      <div className="flex items-center gap-1 px-3 h-12" style={{ WebkitAppRegion: "drag" }}>
        <div style={{ WebkitAppRegion: "no-drag" }} className="flex items-center gap-1">
          <button className="w-8 h-8 rounded-full flex items-center justify-center text-ink-muted hover:text-primary transition-colors">
            <Target size={16} />
          </button>
          <button
            onClick={() => window.electronAPI?.minimizeWindow()}
            className="w-8 h-8 rounded flex items-center justify-center hover:bg-surface-container-high transition-colors text-ink-muted"
          >
            <Minus size={16} />
          </button>
          <button
            onClick={() => window.electronAPI?.closeWindow()}
            className="w-8 h-8 rounded flex items-center justify-center hover:bg-error hover:text-white transition-colors text-ink-muted"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-2 pr-3">
        {/* Discord Link */}
        <a
          href="https://discord.gg/QG8yNNrKm"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-surface/70 backdrop-blur-sm flex items-center justify-center text-ink-muted hover:text-primary hover:bg-surface transition-all shadow-sm"
        >
          <FaDiscord size={16} />
        </a>

        {/* Youtube Link */}
        <a
          href="http://www.youtube.com/@ZaiaUltra"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-surface/70 backdrop-blur-sm flex items-center justify-center text-ink-muted hover:text-primary hover:bg-surface transition-all shadow-sm"
        >
          <FaYoutube size={16} />
        </a>

        {/* Github Link */}
        <a
          href="https://github.com/GozyuPolar-ui"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-surface/70 backdrop-blur-sm flex items-center justify-center text-ink-muted hover:text-primary hover:bg-surface transition-all shadow-sm"
        >
          <FaGithub size={16} />
        </a>
      </div>
    </div>
  );
}