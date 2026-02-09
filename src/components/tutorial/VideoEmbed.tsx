"use client";

export interface LessonVideo {
  title: string;
  youtubeId: string; // e.g. "kQqqs6nB2_s" from https://www.youtube.com/watch?v=kQqqs6nB2_s
}

interface VideoEmbedProps {
  video: LessonVideo;
}

export function VideoEmbed({ video }: VideoEmbedProps) {
  const embedUrl = `https://www.youtube.com/embed/${video.youtubeId}?rel=0`;
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-900">
      <div className="relative aspect-video w-full">
        <iframe
          src={embedUrl}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
      <p className="border-t border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
        {video.title}
      </p>
    </div>
  );
}
