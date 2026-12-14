"use client";

import { useRef, useState } from "react";
import { AlertCircle, ExternalLink } from "lucide-react";

interface ChapterVideoPlayerProps {
  videoUrl: string;
  title?: string;
}

export default function ChapterVideoPlayer({
  videoUrl,
  title = "Chapter video",
}: ChapterVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--capsule-border)] bg-black">
      {failed ? (
        <div className="flex flex-col items-center gap-3 px-6 py-10 text-center text-zinc-200">
          <AlertCircle className="h-8 w-8 text-zinc-400" />
          <p className="text-sm text-zinc-300">
            This video could not be loaded in the browser. The link may be blocked
            or the file may have moved.
          </p>
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-600 px-4 py-2 text-xs text-white hover:bg-zinc-900"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open video
          </a>
        </div>
      ) : (
        <video
          ref={videoRef}
          className="aspect-video w-full bg-black"
          controls
          playsInline
          preload="metadata"
          src={videoUrl}
          title={title}
          onError={() => setFailed(true)}
        >
          Your browser does not support embedded video.{" "}
          <a href={videoUrl}>Download or open the file</a>.
        </video>
      )}
    </div>
  );
}