import { useState } from "react";
import LeftSidebar from "./components/LeftSidebar";
import RightIconBar from "./components/RightIconBar";
import GameHero from "./components/GameHero";

const dummyGames = [
  {
    id: "1",
    title: "BunnyFlock",
    genre: "3D Platformer",
    tagline: "Hop through colorful levels as a charming blue rabbit in this simple 3D platformer.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=700&fit=crop",
    logo: "/PixelVale.jpeg",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=100&h=100&fit=crop",
    hoursPlayed: 12,
  },
];

const dummyArticles = [
  { id: "1", title: "Version 1.0 Released", created_at: new Date().toISOString(), image_url: "" },
  { id: "2", title: "New forest level added", created_at: new Date().toISOString(), image_url: "" },
];

export default function App() {
  const [activeGameId, setActiveGameId] = useState(dummyGames[0].id);
  const [installed, setInstalled] = useState(false);
  const [showGameList, setShowGameList] = useState(false);

  const activeGame = dummyGames.find((g) => g.id === activeGameId);

  return (
    <div className="bg-surface text-on-surface font-body w-screen h-screen flex overflow-hidden">
      <LeftSidebar
        games={dummyGames}
        activeGameId={activeGameId}
        onSelect={setActiveGameId}
        showGameList={showGameList}
        onToggleGameList={() => setShowGameList((v) => !v)}
      />
      <div className="flex-grow relative overflow-hidden">
        <RightIconBar />
        <GameHero
          game={activeGame}
          user={{ username: "Player", avatar: "" }}
          articles={dummyArticles}
          installed={installed}
          onPlay={() => alert("Play game!")}
          onInstall={() => setInstalled(true)}
        />
      </div>
    </div>
  );
}