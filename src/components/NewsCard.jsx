import { useState } from "react";

export default function NewsCard({ articles }) {
  const [tab, setTab] = useState("News");
  const tabs = ["Events", "Notices", "News"];

  return (
    <div className="bg-surface/95 backdrop-blur-sm border border-outline-variant rounded-xl overflow-hidden w-72 shadow-lg">
      {articles[0]?.image_url ? (
        <div className="h-24 w-full overflow-hidden">
          <img src={articles[0].image_url} alt="" className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="h-20 w-full bg-secondary-fixed flex items-center justify-center">
          <span className="text-secondary text-xs font-bold uppercase tracking-wide">Featured</span>
        </div>
      )}
      <div className="px-4 pt-3 flex gap-4 border-b border-outline-variant/50">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-2 text-xs font-bold transition-colors ${
              tab === t ? "text-primary border-b-2 border-primary" : "text-ink-muted"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="px-4 py-3 space-y-2">
        {articles.slice(0, 2).map((article) => (
          <div key={article.id} className="flex justify-between items-center gap-3 cursor-pointer group">
            <span className="text-xs text-ink-rich group-hover:text-primary transition-colors truncate">
              {article.title}
            </span>
            <span className="text-[10px] text-ink-muted shrink-0">
              {new Date(article.created_at).toLocaleDateString("en-US", { month: "2-digit", day: "2-digit" })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}