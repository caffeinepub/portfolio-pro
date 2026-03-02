import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Save, Trash2, Video, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Video as VideoType } from "../../../backend.d";
import {
  useCreateVideo,
  useDeleteVideo,
  useUpdateVideo,
} from "../../../hooks/useQueries";

interface VideoFormData {
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  category: string;
}

const EMPTY_FORM: VideoFormData = {
  title: "",
  description: "",
  videoUrl: "",
  thumbnailUrl: "",
  category: "Tutorial",
};

const CATEGORIES = ["Tutorial", "Course", "Talk", "Demo", "Other"];

interface VideosTabProps {
  videos: VideoType[];
}

function VideoForm({
  initial,
  onSubmit,
  onCancel,
  isPending,
  submitLabel,
}: {
  initial: VideoFormData;
  onSubmit: (data: VideoFormData) => void;
  onCancel: () => void;
  isPending: boolean;
  submitLabel: string;
}) {
  const [form, setForm] = useState(initial);
  const change =
    (field: keyof VideoFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [field]: e.target.value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="glass-card rounded-2xl p-6 space-y-4 border border-primary/20"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Title *</Label>
          <Input
            value={form.title}
            onChange={change("title")}
            placeholder="Video title"
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Category</Label>
          <Select
            value={form.category}
            onValueChange={(v) => setForm((p) => ({ ...p, category: v }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Description *</Label>
        <Textarea
          value={form.description}
          onChange={change("description")}
          placeholder="Video description..."
          className="min-h-[80px] resize-none"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Video URL *</Label>
        <Input
          type="url"
          value={form.videoUrl}
          onChange={change("videoUrl")}
          placeholder="https://youtube.com/watch?v=..."
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Thumbnail URL</Label>
        <Input
          type="url"
          value={form.thumbnailUrl}
          onChange={change("thumbnailUrl")}
          placeholder="https://..."
        />
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={isPending} className="flex-1 gap-2">
          {isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {isPending ? "Saving..." : submitLabel}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="gap-2"
        >
          <X className="w-4 h-4" />
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default function VideosTab({ videos }: VideosTabProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const create = useCreateVideo();
  const update = useUpdateVideo();
  const del = useDeleteVideo();

  const handleCreate = async (data: VideoFormData) => {
    try {
      await create.mutateAsync(data);
      toast.success("Video created!");
      setShowAdd(false);
    } catch {
      toast.error("Failed to create video.");
    }
  };

  const handleUpdate = async (video: VideoType, data: VideoFormData) => {
    try {
      await update.mutateAsync({ id: video.id, ...data });
      toast.success("Video updated!");
      setEditingId(null);
    } catch {
      toast.error("Failed to update video.");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("Delete this video?")) return;
    try {
      await del.mutateAsync(id);
      toast.success("Video deleted.");
    } catch {
      toast.error("Failed to delete video.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Video className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-foreground">
              Videos
            </h2>
            <p className="text-muted-foreground text-sm">
              {videos.length} video(s)
            </p>
          </div>
        </div>
        <Button
          onClick={() => setShowAdd(!showAdd)}
          className="gap-2"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          Add Video
        </Button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 overflow-hidden"
          >
            <VideoForm
              initial={EMPTY_FORM}
              onSubmit={handleCreate}
              onCancel={() => setShowAdd(false)}
              isPending={create.isPending}
              submitLabel="Create Video"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {videos.map((video) => (
          <motion.div
            key={video.id.toString()}
            layout
            className="glass-card rounded-xl p-5"
          >
            {editingId === video.id ? (
              <VideoForm
                initial={{
                  title: video.title,
                  description: video.description,
                  videoUrl: video.videoUrl,
                  thumbnailUrl: video.thumbnail?.getDirectURL() ?? "",
                  category: video.category,
                }}
                onSubmit={(data) => handleUpdate(video, data)}
                onCancel={() => setEditingId(null)}
                isPending={update.isPending}
                submitLabel="Update Video"
              />
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display font-bold text-base text-foreground truncate">
                      {video.title}
                    </h3>
                    <Badge variant="secondary" className="text-xs shrink-0">
                      {video.category}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-1 mb-1">
                    {video.description}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground truncate">
                    {video.videoUrl}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setEditingId(video.id)}
                    className="h-8 w-8"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(video.id)}
                    disabled={del.isPending}
                    className="h-8 w-8 text-destructive hover:text-destructive"
                  >
                    {del.isPending ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5" />
                    )}
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
