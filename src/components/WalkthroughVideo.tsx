type WalkthroughVideoProps = {
  /** Root-relative path of the H.264 MP4, e.g. "/videos/jmz901-hardware-walkthrough.mp4". */
  src: string;
  /** Root-relative 16:9 poster frame shown before playback starts. */
  poster: string;
  /** Accessible name for the player, matching the visible heading. */
  title: string;
  className?: string;
};

/**
 * Responsive 16:9 player for the hardware walkthrough. Playback is always
 * user-initiated: no autoPlay and no muted loop, so the page never starts
 * talking on its own.
 */
export default function WalkthroughVideo({ src, poster, title, className = "" }: WalkthroughVideoProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[#d4dde8] bg-[#0d1b2f] shadow-[0_18px_45px_rgba(23,43,72,0.12)] ${className}`}
    >
      <video
        className="aspect-video h-full w-full object-cover"
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={title}
        width={1280}
        height={720}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video element. The walkthrough is available at {src}.
      </video>
    </div>
  );
}
