import { FaDiscord, FaYoutube, FaGithub } from "react-icons/fa";
import { Settings } from "lucide-react";

export default function SocialSidebar() {
  const icons = [
    { Icon: FaDiscord, href: "https://discord.gg/QG8yNNrKm" },
    { Icon: FaYoutube, href: "http://www.youtube.com/@ZaiaUltra" },
    { Icon: FaGithub, href: "https://github.com/GozyuPolar-ui" },
  ];

  return (
    <div className="absolute right-4 top-16 z-40 flex flex-col gap-3">
      <button className="w-10 h-10 rounded-full bg-surface/70 backdrop-blur-sm flex items-center justify-center text-ink-muted hover:text-primary hover:bg-surface transition-all shadow-sm">
        <Settings size={18} />
      </button>
      <div className="w-8 h-px bg-outline-variant/50 mx-auto" />
      {icons.map(({ Icon, href }, i) => (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-surface/70 backdrop-blur-sm flex items-center justify-center text-ink-muted hover:text-primary hover:bg-surface transition-all shadow-sm"
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}