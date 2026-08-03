import { Play, Download, Menu } from "lucide-react";
import NewsCard from "./NewsCard";

export default function GameHero({ game, user, articles, installed, onPlay, onInstall }) {
  return (
    <div className="w-full h-full relative">
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${game.image})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
      </div>

      <div className="relative z-10 h-full flex flex-col p-10 pt-16">
        <div className="max-w-md">
          {game.logo && <img src={game.logo} alt={game.title} className="h-12 w-auto rounded-lg mb-6" />}
          <h1 className="font-display text-ink-rich text-3xl mb-2 leading-tight">{game.title}</h1>
          <p className="text-on-surface-variant text-sm mb-6">{game.tagline}</p>
          <button className="text-xs font-bold bg-surface/80 backdrop-blur-sm border border-outline-variant px-4 py-2 rounded-full text-ink-rich hover:border-primary transition-colors">
            Version Highlights
          </button>
        </div>

        <div className="mt-auto">
          <NewsCard articles={articles} />
        </div>
      </div>

      <div className="absolute bottom-8 right-10 z-20 flex items-center gap-3">
        {installed ? (
          <>
            <button
              onClick={onPlay}
              className="bg-primary text-white font-display px-10 py-3.5 rounded-full flex items-center gap-3 hover:brightness-110 transition-colors shadow-lg"
            >
              <Play size={20} fill="white" />
              Start Game
            </button>
            <button className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary transition-all shadow-md">
              <Menu size={18} />
            </button>
          </>
        ) : (
          <button
            onClick={onInstall}
            className="bg-primary text-white font-display px-10 py-3.5 rounded-full flex items-center gap-3 hover:brightness-110 transition-colors shadow-lg"
          >
            <Download size={20} />
            Install
          </button>
        )}
      </div>
    </div>
  );
}