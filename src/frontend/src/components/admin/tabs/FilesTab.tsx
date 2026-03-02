import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { FileItem } from "../../../backend.d";
import {
  useCreateFile,
  useDeleteFile,
  useUpdateFile,
} from "../../../hooks/useQueries";

interface FileFormData {
  name: string;
  description: string;
  fileUrl: string;
  fileType: string;
  fileSize: string;
}

const EMPTY_FORM: FileFormData = {
  name: "",
  description: "",
  fileUrl: "",
  fileType: "PDF",
  fileSize: "",
};

interface FilesTabProps {
  files: FileItem[];
}

function FileForm({
  initial,
  onSubmit,
  onCancel,
  isPending,
  submitLabel,
}: {
  initial: FileFormData;
  onSubmit: (data: FileFormData) => void;
  onCancel: () => void;
  isPending: boolean;
  submitLabel: string;
}) {
  const [form, setForm] = useState(initial);
  const change =
    (field: keyof FileFormData) =>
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
          <Label>File Name *</Label>
          <Input
            value={form.name}
            onChange={change("name")}
            placeholder="Resume 2026"
            required
          />
        </div>
        <div className="space-y-2">
          <Label>File Type</Label>
          <Input
            value={form.fileType}
            onChange={change("fileType")}
            placeholder="PDF"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea
          value={form.description}
          onChange={change("description")}
          placeholder="File description..."
          className="min-h-[80px] resize-none"
        />
      </div>

      <div className="space-y-2">
        <Label>File URL *</Label>
        <Input
          type="url"
          value={form.fileUrl}
          onChange={change("fileUrl")}
          placeholder="https://..."
          required
        />
      </div>

      <div className="space-y-2">
        <Label>File Size</Label>
        <Input
          value={form.fileSize}
          onChange={change("fileSize")}
          placeholder="245 KB"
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

export default function FilesTab({ files }: FilesTabProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const create = useCreateFile();
  const update = useUpdateFile();
  const del = useDeleteFile();

  const handleCreate = async (data: FileFormData) => {
    try {
      await create.mutateAsync(data);
      toast.success("File created!");
      setShowAdd(false);
    } catch {
      toast.error("Failed to create file.");
    }
  };

  const handleUpdate = async (file: FileItem, data: FileFormData) => {
    try {
      await update.mutateAsync({ id: file.id, ...data });
      toast.success("File updated!");
      setEditingId(null);
    } catch {
      toast.error("Failed to update file.");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("Delete this file?")) return;
    try {
      await del.mutateAsync(id);
      toast.success("File deleted.");
    } catch {
      toast.error("Failed to delete file.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-foreground">
              Files
            </h2>
            <p className="text-muted-foreground text-sm">
              {files.length} file(s)
            </p>
          </div>
        </div>
        <Button
          onClick={() => setShowAdd(!showAdd)}
          className="gap-2"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          Add File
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
            <FileForm
              initial={EMPTY_FORM}
              onSubmit={handleCreate}
              onCancel={() => setShowAdd(false)}
              isPending={create.isPending}
              submitLabel="Create File"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {files.map((file) => (
          <motion.div
            key={file.id.toString()}
            layout
            className="glass-card rounded-xl p-5"
          >
            {editingId === file.id ? (
              <FileForm
                initial={{
                  name: file.name,
                  description: file.description,
                  fileUrl: file.file?.getDirectURL() ?? "",
                  fileType: file.fileType,
                  fileSize: file.fileSize,
                }}
                onSubmit={(data) => handleUpdate(file, data)}
                onCancel={() => setEditingId(null)}
                isPending={update.isPending}
                submitLabel="Update File"
              />
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-base text-foreground mb-1">
                    {file.name}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-1 mb-2">
                    {file.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="px-2 py-0.5 bg-muted rounded">
                      {file.fileType}
                    </span>
                    <span>{file.fileSize}</span>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setEditingId(file.id)}
                    className="h-8 w-8"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(file.id)}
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
