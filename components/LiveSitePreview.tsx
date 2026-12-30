"use client";

type LiveSitePreviewProps = {
  src: string;
  title: string;
  interactive?: boolean;
};

export function LiveSitePreview({ src, title, interactive = false }: LiveSitePreviewProps) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: "inline-size" }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        aria-hidden={!interactive}
        tabIndex={interactive ? 0 : -1}
        className={`absolute top-0 left-0 block border-0 ${interactive ? "" : "pointer-events-none"}`}
        style={{
          width: "240cqw",
          height: "195cqw",
          transform: "scale(0.4166667)",
          transformOrigin: "top left",
        }}
      />
    </div>
  );
}
