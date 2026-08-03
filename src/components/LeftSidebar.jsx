import { LayoutGrid } from "lucide-react";

export default function LeftSidebar({ games, activeGameId, onSelect, showGameList, onToggleGameList }) {
  return (
    <aside className="w-16 shrink-0 bg-surface-container-low border-r border-outline-variant flex flex-col items-center justify-between py-4 relative">
      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-display text-sm">
        PV
      </div>

      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-secondary overflow-hidden bg-surface-container" />
        <button
          onClick={onToggleGameList}
          className="w-10 h-10 rounded-lg bg-surface-container-high hover:bg-primary hover:text-white transition-colors flex items-center justify-center text-ink-muted"
        >
          <LayoutGrid size={18} />
        </button>
      </div>

      {showGameList && (
        <div className="absolute left-full bottom-4 ml-2 bg-surface border border-outline-variant rounded-xl shadow-lg p-2 w-48 z-50">
          {games.map((game) => (
            <button
              key={game.id}
              onClick={() => {
                onSelect(game.id);
                onToggleGameList();
              }}
              className={`w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors ${
                activeGameId === game.id ? "bg-primary/10 text-primary" : "hover:bg-surface-container-low"
              }`}
            >
              <div
                className="w-8 h-8 rounded bg-cover bg-center shrink-0"
                style={{ backgroundImage: `url(${game.thumbnail})` }}
              />
              <span className="text-xs font-bold truncate">{game.title}</span>
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}