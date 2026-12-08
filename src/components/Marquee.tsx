import type { ReactNode } from "react";

type MarqueeProps = { children: ReactNode; speed?: number; className?: string };

/** Endless horizontal ticker. Pauses on hover and stops for reduced-motion users. */
export function Marquee({ children, speed = 40, className = "" }: MarqueeProps) {
  const track = (hidden: boolean) => (
    <div
      aria-hidden={hidden || undefined}
      style={{ animationDuration: `${speed}s` }}
      className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-12 pr-12 motion-reduce:animate-none group-hover:[animation-play-state:paused]"
    >
      {children}
    </div>
  );
  return (
    <div className={`group flex overflow-hidden ${className}`}>
      {track(false)}
      {track(true)}
    </div>
  );
}
