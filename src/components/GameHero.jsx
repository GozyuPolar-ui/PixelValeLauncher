import { Clock, ShieldCheck, FolderOpen, Trash2, Play, Download, Menu } from "lucide-react";
import NewsStrip from "./NewsStrip";

export default function GameHero({ game, user, articles, installed, onPlay, onInstall }) {
  return (
    <div className="flex-grow relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${game.image})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface/40 to-transparent" />
      </div>

      {/* Game title info - upper left */}
      <div className="relative z-10 p-10 pt-16 max-w-xl">
        <div className="flex gap-2 mb-4">
          <span className="bg-secondary text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
            {game.genre}
          </span>
        </div>
        <h1 className="font-display text-ink-rich text-5xl mb-4 leading-none">{game.title}</h1>
        <p className="text-on-surface-variant max-w-md leading-relaxed">{game.tagline}</p>
      </div>

      {/* Notice card - mid left, floating */}
      <div className="relative z-10 px-10 mt-auto mb-4">
        <NewsStrip articles={articles} />
      </div>

      {/* Bottom-left: avatar + grid icon */}
      <div className="absolute bottom-6 left-10 z-30 flex items-end gap-2">
        <div className="w-12 h-12 rounded-full border-2 border-secondary overflow-hidden bg-surface-container shadow-md">
          {user?.avatar && <img src={user.avatar} alt="" className="w-full h-full object-cover" />}
        </div>
        <div className="text-xs bg-surface/80 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm">
          <div className="font-bold">{user?.username || "Player"}</div>
          <span className="text-secondary flex items-center gap-1">
            <Clock size={10} /> {game.hoursPlayed || 0}h
          </span>
        </div>
      </div>

      {/* Bottom-right: Play + Menu */}
      <div className="absolute bottom-6 right-10 z-30 flex items-center gap-3">
        {installed ? (
          <>
            <button
              onClick={onPlay}
              className="pixel-border bg-primary text-white font-display px-12 py-5 rounded-full flex items-center gap-3 hover:brightness-110 transition-colors"
            >
              <Play size={24} fill="white" />
              PLAY
            </button>
            <button className="w-14 h-14 bg-surface/80 border border-outline-variant rounded-full flex items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary transition-all">
              <Menu size={20} />
            </button>
          </>
        ) : (
          <button
            onClick={onInstall}
            className="pixel-border bg-primary text-white font-display px-12 py-5 rounded-full flex items-center gap-3 hover:brightness-110 transition-colors"
          >
            <Download size={24} />
            INSTALL
          </button>
        )}
      </div>
    </div>
  );
}