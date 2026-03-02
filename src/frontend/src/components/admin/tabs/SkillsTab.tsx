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
import { Slider } from "@/components/ui/slider";
import { Loader2, Pencil, Plus, Save, Trash2, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Skill } from "../../../backend.d";
import {
  useCreateSkill,
  useDeleteSkill,
  useUpdateSkill,
} from "../../../hooks/useQueries";

interface SkillFormData {
  name: string;
  level: number;
  category: string;
}

const EMPTY_FORM: SkillFormData = { name: "", level: 80, category: "frontend" };
const CATEGORIES = ["frontend", "backend", "other"];

interface SkillsTabProps {
  skills: Skill[];
}

function SkillForm({
  initial,
  onSubmit,
  onCancel,
  isPending,
  submitLabel,
}: {
  initial: SkillFormData;
  onSubmit: (data: SkillFormData) => void;
  onCancel: () => void;
  isPending: boolean;
  submitLabel: string;
}) {
  const [form, setForm] = useState(initial);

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
          <Label>Skill Name *</Label>
          <Input
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            placeholder="React, TypeScript, etc."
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
                <SelectItem key={c} value={c} className="capitalize">
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between">
          <Label>Proficiency Level</Label>
          <span className="font-mono text-sm text-primary">{form.level}%</span>
        </div>
        <Slider
          value={[form.level]}
          onValueChange={([v]) => setForm((p) => ({ ...p, level: v }))}
          min={0}
          max={100}
          step={5}
          className="w-full"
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

export default function SkillsTab({ skills }: SkillsTabProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const create = useCreateSkill();
  const update = useUpdateSkill();
  const del = useDeleteSkill();

  const handleCreate = async (data: SkillFormData) => {
    try {
      await create.mutateAsync(data);
      toast.success("Skill created!");
      setShowAdd(false);
    } catch {
      toast.error("Failed to create skill.");
    }
  };

  const handleUpdate = async (skill: Skill, data: SkillFormData) => {
    try {
      await update.mutateAsync({ id: skill.id, ...data });
      toast.success("Skill updated!");
      setEditingId(null);
    } catch {
      toast.error("Failed to update skill.");
    }
  };

  const handleDelete = async (id: bigint) => {
    if (!confirm("Delete this skill?")) return;
    try {
      await del.mutateAsync(id);
      toast.success("Skill deleted.");
    } catch {
      toast.error("Failed to delete skill.");
    }
  };

  const byCategory = CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] = skills.filter((s) => s.category === cat);
      return acc;
    },
    {} as Record<string, Skill[]>,
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-foreground">
              Skills
            </h2>
            <p className="text-muted-foreground text-sm">
              {skills.length} skill(s)
            </p>
          </div>
        </div>
        <Button
          onClick={() => setShowAdd(!showAdd)}
          className="gap-2"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          Add Skill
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
            <SkillForm
              initial={EMPTY_FORM}
              onSubmit={handleCreate}
              onCancel={() => setShowAdd(false)}
              isPending={create.isPending}
              submitLabel="Create Skill"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-6">
        {CATEGORIES.map((cat) => {
          const catSkills = byCategory[cat] ?? [];
          if (catSkills.length === 0) return null;
          return (
            <div key={cat}>
              <h3 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3 capitalize">
                {cat}
              </h3>
              <div className="space-y-3">
                {catSkills.map((skill) => (
                  <motion.div
                    key={skill.id.toString()}
                    layout
                    className="glass-card rounded-xl p-4"
                  >
                    {editingId === skill.id ? (
                      <SkillForm
                        initial={{
                          name: skill.name,
                          level: Number(skill.level),
                          category: skill.category,
                        }}
                        onSubmit={(data) => handleUpdate(skill, data)}
                        onCancel={() => setEditingId(null)}
                        isPending={update.isPending}
                        submitLabel="Update Skill"
                      />
                    ) : (
                      <div className="flex items-center gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-sm text-foreground">
                              {skill.name}
                            </span>
                            <span className="font-mono text-xs text-primary">
                              {skill.level.toString()}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-surface-2 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary/70 rounded-full"
                              style={{ width: `${skill.level.toString()}%` }}
                            />
                          </div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => setEditingId(skill.id)}
                            className="h-8 w-8"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => handleDelete(skill.id)}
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
        })}
      </div>
    </div>
  );
}
