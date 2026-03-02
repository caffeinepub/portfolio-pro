import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Pencil, Plus, Save, Share2, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { SocialLink } from "../../../backend.d";
import {
  useCreateSocialLink,
  useDeleteSocialLink,
  useUpdateSocialLink,
} from "../../../hooks/useQueries";

interface SocialFormData {
  platform: string;
  url: string;
  iconName: string;
}

const EMPTY_FORM: SocialFormData = { platform: "", url: "", iconName: "" };

interface SocialLinksTabProps {
  socialLinks: SocialLink[];
}

function SocialForm({
  initial,
  onSubmit,
  onCancel,
  isPending,
  submitLabel,
}: {
  initial: SocialFormData;
  onSubmit: (data: SocialFormData) => void;
  onCancel: () => void;
  isPending: boolean;
  submitLabel: string;
}) {
  const [form, setForm] = useState(initial);
  const change =
    (field: keyof SocialFormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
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
          <Label>Platform Name *</Label>
          <Input
            value={form.platform}
            onChange={change("platform")}
            placeholder="GitHub"
            required
          />
        </div>
        <div className="space-y-2">
          <Label>Icon Name *</Label>
          <Input
            value={form.iconName}
            onChange={change("iconName")}
            placeholder="github (lowercase)"
            required
          />
          <p className="text-xs text-muted-foreground">
            e.g., github, linkedin, twitter, youtube
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <Label>URL *</Label>
        <Input
          type="url"
          value={form.url}
          onChange={change("url")}
          placeholder="https://github.com/yourusername"
          required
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

export default function SocialLinksTab({ socialLinks }: SocialLinksTabProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const create = useCreateSocialLink();
  const update = useUpdateSocialLink();
  const del = useDeleteSocialLink();

  const handleCreate = async (data: SocialFormData) => {
    try {
      await create.mutateAsync(data);
      toast.success("Social link created!");
      setShowAdd(false);
    } catch {
      toast.error("Failed to create social link.");
    }
  };

  const handleUpdate = async (link: SocialLink, data: SocialFormData) => {
    try {
      await update.mutateAsync({ id: link.id, ...data });
      toast.success("Social link updated!");
      setEditingId(null);
    } catch {
      toast.error("Failed to update social link.");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("Delete this social link?")) return;
    try {
      await del.mutateAsync(id);
      toast.success("Social link deleted.");
    } catch {
      toast.error("Failed to delete social link.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Share2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-foreground">
              Social Links
            </h2>
            <p className="text-muted-foreground text-sm">
              {socialLinks.length} link(s)
            </p>
          </div>
        </div>
        <Button
          onClick={() => setShowAdd(!showAdd)}
          className="gap-2"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          Add Link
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
            <SocialForm
              initial={EMPTY_FORM}
              onSubmit={handleCreate}
              onCancel={() => setShowAdd(false)}
              isPending={create.isPending}
              submitLabel="Create Link"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {socialLinks.map((link) => (
          <motion.div
            key={link.id.toString()}
            layout
            className="glass-card rounded-xl p-4"
          >
            {editingId === link.id ? (
              <SocialForm
                initial={{
                  platform: link.platform,
                  url: link.url,
                  iconName: link.iconName,
                }}
                onSubmit={(data) => handleUpdate(link, data)}
                onCancel={() => setEditingId(null)}
                isPending={update.isPending}
                submitLabel="Update Link"
              />
            ) : (
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Share2 className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-sm text-foreground">
                      {link.platform}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground truncate">
                      {link.url}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setEditingId(link.id)}
                    className="h-8 w-8"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(link.id)}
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
