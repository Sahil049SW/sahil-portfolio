import { DemoFrame } from "@/components/DemoFrame";

/**
 * Recorded terminal demo, served from /public/demos. The recordings are
 * silent, so the caption states what the viewer will see. Both demos run
 * on simulated providers (no network, no real data), which is what the
 * DemoFrame badge asserts.
 */
export function DemoVideo({
  title,
  src,
  caption,
}: {
  title: string;
  src: string;
  caption: string;
}) {
  return (
    <DemoFrame title={title}>
      <video
        controls
        preload="metadata"
        playsInline
        aria-label={`${title}. ${caption}`}
        className="aspect-[1920/1012] w-full bg-black"
      >
        <source src={src} type="video/mp4" />
        Your browser cannot play this video.{" "}
        <a href={src} className="text-accent underline underline-offset-4">
          Download the recording (MP4)
        </a>
        .
      </video>
      <p className="mt-3 text-sm leading-relaxed text-fg-muted">{caption}</p>
    </DemoFrame>
  );
}
