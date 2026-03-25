interface Props {
  podcastDate: string;
  youtubeUrl: string;
  sourceFile: string;
}

export default function SourceLink({ podcastDate, youtubeUrl, sourceFile }: Props) {
  const formatted = new Date(podcastDate).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <footer
      className="px-6 md:px-12 lg:px-20 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
      style={{ borderTop: "1px solid var(--color-border)" }}
    >
      <p
        className="text-[11px] tracking-[0.15em] uppercase"
        style={{ fontFamily: "var(--font-ui)", color: "var(--color-text-muted)" }}
      >
        From Lenny&apos;s Podcast · {formatted} · {sourceFile}
      </p>

      <a
        href={youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase transition-opacity duration-200 hover:opacity-60"
        style={{ fontFamily: "var(--font-ui)", color: "var(--color-text-muted)" }}
      >
        Watch on YouTube
        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </footer>
  );
}
