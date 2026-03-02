import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  FolderKanban,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Project } from "../../../backend.d";
import {
  useCreateProject,
  useDeleteProject,
  useUpdateProject,
} from "../../../hooks/useQueries";

interface ProjectFormData {
  title: string;
  description: string;
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  tags: string;
  displayOrder: string;
}

const EMPTY_FORM: ProjectFormData = {
  title: "",
  description: "",
  imageUrl: "",
  liveUrl: "",
  githubUrl: "",
  tags: "",
  displayOrder: "0",
};

interface ProjectsTabProps {
  projects: Project[];
}

function ProjectForm({
  initial,
  onSubmit,
  onCancel,
  isPending,
  submitLabel,
}: {
  initial: ProjectFormData;
  onSubmit: (data: ProjectFormData) => void;
  onCancel: () => void;
  isPending: boolean;
  submitLabel: string;
}) {
  const [form, setForm] = useState(initial);
  const change =
    (field: keyof ProjectFormData) =>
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
            placeholder="Project name"
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Display Order</Label>
          <Input
            type="number"
            value={form.displayOrder}
            onChange={change("displayOrder")}
            min="0"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Description *</Label>
        <Textarea
          value={form.description}
          onChange={change("description")}
          placeholder="Project description..."
          className="min-h-[80px] resize-none"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Image URL</Label>
        <Input
          type="url"
          value={form.imageUrl}
          onChange={change("imageUrl")}
          placeholder="https://..."
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Live URL</Label>
          <Input
            type="url"
            value={form.liveUrl}
            onChange={change("liveUrl")}
            placeholder="https://..."
          />
        </div>
        <div className="space-y-2">
          <Label>GitHub URL</Label>
          <Input
            type="url"
            value={form.githubUrl}
            onChange={change("githubUrl")}
            placeholder="https://github.com/..."
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Tags (comma-separated)</Label>
        <Input
          value={form.tags}
          onChange={change("tags")}
          placeholder="React, TypeScript, Node.js"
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

export default function ProjectsTab({ projects }: ProjectsTabProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const create = useCreateProject();
  const update = useUpdateProject();
  const del = useDeleteProject();

  const handleCreate = async (data: ProjectFormData) => {
    try {
      await create.mutateAsync({
        ...data,
        tags: data.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        displayOrder: Number(data.displayOrder) || 0,
      });
      toast.success("Project created!");
      setShowAdd(false);
    } catch {
      toast.error("Failed to create project.");
    }
  };

  const handleUpdate = async (project: Project, data: ProjectFormData) => {
    try {
      await update.mutateAsync({
        id: project.id,
        ...data,
        tags: data.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        displayOrder: Number(data.displayOrder) || 0,
      });
      toast.success("Project updated!");
      setEditingId(null);
    } catch {
      toast.error("Failed to update project.");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    try {
      await del.mutateAsync(id);
      toast.success("Project deleted.");
    } catch {
      toast.error("Failed to delete project.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <FolderKanban className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-foreground">
              Projects
            </h2>
            <p className="text-muted-foreground text-sm">
              {projects.length} project(s)
            </p>
          </div>
        </div>
        <Button
          onClick={() => setShowAdd(!showAdd)}
          className="gap-2"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          Add Project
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
            <ProjectForm
              initial={EMPTY_FORM}
              onSubmit={handleCreate}
              onCancel={() => setShowAdd(false)}
              isPending={create.isPending}
              submitLabel="Create Project"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {projects.map((project) => (
          <motion.div
            key={project.id.toString()}
            layout
            className="glass-card rounded-xl p-5"
          >
            {editingId === project.id ? (
              <ProjectForm
                initial={{
                  title: project.title,
                  description: project.description,
                  imageUrl: project.image?.getDirectURL() ?? "",
                  liveUrl: project.liveUrl,
                  githubUrl: project.githubUrl,
                  tags: project.tags.join(", "),
                  displayOrder: project.displayOrder.toString(),
                }}
                onSubmit={(data) => handleUpdate(project, data)}
                onCancel={() => setEditingId(null)}
                isPending={update.isPending}
                submitLabel="Update Project"
              />
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-base text-foreground mb-1">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setEditingId(project.id)}
                    className="h-8 w-8"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(project.id)}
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
