import { useState } from "react";
import TitleBar from "./components/TitleBar";
import GameSwitcher from "./components/GameSwitcher";
import GameHero from "./components/GameHero";
import SocialSidebar from "./components/SocialSidebar";

const dummyGames = [
  {
    id: "1",
    title: "BunnyFlock",
    genre: "3D Platformer",
    tagline: "Hop through colorful levels as a charming blue rabbit in this simple 3D platformer.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=700&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=100&h=100&fit=crop",
    hoursPlayed: 12,
  },
];

const dummyArticles = [
  { id: "1", title: "Version 1.0 Released", created_at: new Date().toISOString(), image_url: "" },
];

export default function App() {
  const [activeGameId, setActiveGameId] = useState(dummyGames[0].id);
  const [installed, setInstalled] = useState(false);

  const activeGame = dummyGames.find((g) => g.id === activeGameId);

  return (
    <div className="bg-surface text-on-surface font-body w-screen h-screen flex flex-col overflow-hidden">
      <TitleBar />
        <main className="flex-grow relative flex overflow-hidden">
        <GameSwitcher games={dummyGames} activeGameId={activeGameId} onSelect={setActiveGameId} />
        <SocialSidebar />
        <GameHero
          game={activeGame}
          user={{ username: "Player", avatar: "" }}
          articles={dummyArticles}
          installed={installed}
          onPlay={() => alert("Play game!")}
          onInstall={() => setInstalled(true)}
        />
      </main>
      <footer className="h-8 bg-surface-container-high border-t border-outline-variant px-6 flex items-center justify-between text-[10px] text-ink-muted">
        <div>© 2024 Pixelvale Indie Games. Crafted with care.</div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-primary">Legal</a>
          <a href="#" className="hover:text-primary">Privacy</a>
        </div>
      </footer>
    </div>
  );
}