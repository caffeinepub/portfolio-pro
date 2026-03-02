import { BookOpen, ExternalLink, Play, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Video } from "../../backend.d";

interface VideosSectionProps {
  videos: Video[];
}

function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

function extractVimeoId(url: string): string | null {
  const match = url.match(/vimeo\.com\/(\d+)/);
  return match ? match[1] : null;
}

function getEmbedUrl(videoUrl: string): string | null {
  const ytId = extractYouTubeId(videoUrl);
  if (ytId) return `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`;

  const vimeoId = extractVimeoId(videoUrl);
  if (vimeoId) return `https://player.vimeo.com/video/${vimeoId}?autoplay=1`;

  return null;
}

function getThumbnailUrl(videoUrl: string): string {
  const ytId = extractYouTubeId(videoUrl);
  if (ytId) return `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`;
  return "";
}

const CATEGORY_COLORS: Record<string, string> = {
  Tutorial: "text-primary bg-primary/10 border-primary/20",
  Course: "text-accent bg-accent/10 border-accent/20",
  Talk: "oklch(0.72 0.18 310)",
  Demo: "oklch(0.70 0.20 160)",
};

function VideoCard({ video, onClick }: { video: Video; onClick: () => void }) {
  const thumbnailUrl =
    video.thumbnail?.getDirectURL() ?? getThumbnailUrl(video.videoUrl);
  const catClass =
    CATEGORY_COLORS[video.category] ??
    "text-muted-foreground bg-muted border-border";

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -6 }}
      className="group glass-card rounded-2xl overflow-hidden glow-border-hover transition-all duration-500 cursor-pointer"
      onClick={onClick}
    >
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden bg-surface-2">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-surface-2">
            <BookOpen className="w-12 h-12 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center shadow-glow-md opacity-90 group-hover:opacity-100 transition-opacity"
          >
            <Play
              className="w-5 h-5 text-primary-foreground ml-1"
              fill="currentColor"
            />
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-base text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {video.title}
          </h3>
          <span
            className={`shrink-0 px-2.5 py-0.5 rounded-full text-xs font-medium border ${catClass}`}
          >
            {video.category}
          </span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
          {video.description}
        </p>
      </div>
    </motion.article>
  );
}

function VideoModal({ video, onClose }: { video: Video; onClose: () => void }) {
  const embedUrl = getEmbedUrl(video.videoUrl);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="relative z-10 w-full max-w-4xl glass-card rounded-2xl overflow-hidden glow-border"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full glass-card text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Video embed */}
          {embedUrl ? (
            <div className="aspect-video w-full bg-black">
              <iframe
                src={embedUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          ) : (
            <div className="aspect-video flex items-center justify-center bg-surface-2">
              <div className="text-center">
                <Play className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  Video cannot be embedded
                </p>
                <a
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold mx-auto w-fit"
                >
                  <ExternalLink className="w-4 h-4" />
                  Watch on External Site
                </a>
              </div>
            </div>
          )}

          {/* Info */}
          <div className="p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-xl text-foreground">
                  {video.title}
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  {video.description}
                </p>
              </div>
              <span className="shrink-0 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                {video.category}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function VideosSection({ videos }: VideosSectionProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  return (
    <section id="videos" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 section-bg-alt" />
      <div className="absolute left-1/3 top-1/4 w-80 h-80 bg-primary/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[11px] text-primary/60 tracking-[0.2em] uppercase mb-3 block">
            04 / Learning
          </span>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-4">
            Videos & <span className="text-gradient-cyan">Courses</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Tutorials and course content covering modern web development, best
            practices, and advanced techniques.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <VideoCard
              key={video.id.toString()}
              video={video}
              onClick={() => setSelectedVideo(video)}
            />
          ))}
        </div>
      </div>

      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </section>
  );
}
