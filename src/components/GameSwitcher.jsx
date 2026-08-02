import { Plus } from "lucide-react";

export default function GameSwitcher({ games, activeGameId, onSelect }) {
  return (
    <aside className="w-24 bg-surface-container-low flex flex-col items-center py-4 z-20 border-r border-outline-variant">
      <div className="mb-6">
        <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center text-white font-display text-xs">PV</div>
      </div>

      <div className="w-full h-px bg-outline-variant mb-4" />

      <div className="flex-1 w-full overflow-y-auto custom-scrollbar px-2">
        <div className="grid grid-cols-2 gap-2">
          {games.map((game) => (
            <div key={game.id} className="group relative cursor-pointer" onClick={() => onSelect(game.id)}>
              <div
                className={`w-full aspect-square rounded-lg bg-paper-dark border-2 p-0.5 overflow-hidden transition-all ${
                  activeGameId === game.id
                    ? "border-primary game-card-active"
                    : "border-outline-variant hover:border-primary"
                }`}
              >
                <div
                  className="w-full h-full bg-cover bg-center rounded"
                  style={{ backgroundImage: `url(${game.thumbnail})` }}
                />
              </div>
              <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-ink-rich text-white px-3 py-1.5 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                {game.title}
              </div>
            </div>
          ))}

          <button className="w-full aspect-square rounded-lg border-2 border-dashed border-outline-variant flex items-center justify-center text-outline hover:text-primary hover:border-primary transition-all">
            <Plus size={20} />
          </button>
        </div>
      </div>
    </aside>
  );
}