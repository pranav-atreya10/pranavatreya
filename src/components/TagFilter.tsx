import { useEffect, useState } from "react";

interface Props {
  tags: string[];
}

/**
 * The only hydrated piece on the site. Project cards render as plain static
 * HTML from ProjectCard.astro; this island just toggles their visibility by
 * reading the `data-tags` attribute already present in the markup, so no
 * project data needs to be duplicated into JS.
 */
export default function TagFilter({ tags }: Props) {
  const [active, setActive] = useState<string>("all");

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-project-card]");
    cards.forEach((card) => {
      const cardTags = card.dataset.tags?.split(",") ?? [];
      const show = active === "all" || cardTags.includes(active);
      card.classList.toggle("hidden", !show);
    });
  }, [active]);

  const options = ["all", ...tags];

  return (
    <div role="group" aria-label="Filter projects by tag" className="mb-8 flex flex-wrap gap-2">
      {options.map((tag) => (
        <button
          key={tag}
          type="button"
          aria-pressed={active === tag}
          onClick={() => setActive(tag)}
          className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
            active === tag
              ? "border-accent bg-accent text-bg"
              : "border-border text-muted hover:border-accent hover:text-accent"
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
