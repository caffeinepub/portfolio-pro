import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, User } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { PortfolioInfo } from "../../../backend.d";
import { useSetPortfolioInfo } from "../../../hooks/useQueries";

interface PortfolioInfoTabProps {
  portfolioInfo?: PortfolioInfo;
}

export default function PortfolioInfoTab({
  portfolioInfo,
}: PortfolioInfoTabProps) {
  const [form, setForm] = useState({
    name: portfolioInfo?.name ?? "",
    tagline: portfolioInfo?.tagline ?? "",
    bio: portfolioInfo?.bio ?? "",
    profileImageUrl: portfolioInfo?.profileImage?.getDirectURL() ?? "",
    resumeUrl: portfolioInfo?.resume?.getDirectURL() ?? "",
  });

  const mutation = useSetPortfolioInfo();

  const handleChange =
    (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync(form);
      toast.success("Portfolio info updated successfully!");
    } catch {
      toast.error("Failed to update portfolio info. Please try again.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <User className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">
            Portfolio Info
          </h2>
          <p className="text-muted-foreground text-sm">
            Update your personal details and bio
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-card rounded-2xl p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={form.name}
              onChange={handleChange("name")}
              placeholder="Alex Johnson"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tagline">Tagline</Label>
            <Input
              id="tagline"
              value={form.tagline}
              onChange={handleChange("tagline")}
              placeholder="Full-Stack Developer"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            value={form.bio}
            onChange={handleChange("bio")}
            placeholder="Tell your story..."
            className="min-h-[120px] resize-none"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="profileImageUrl">Profile Image URL</Label>
          <Input
            id="profileImageUrl"
            type="url"
            value={form.profileImageUrl}
            onChange={handleChange("profileImageUrl")}
            placeholder="https://example.com/photo.jpg"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="resumeUrl">Resume URL</Label>
          <Input
            id="resumeUrl"
            type="url"
            value={form.resumeUrl}
            onChange={handleChange("resumeUrl")}
            placeholder="https://example.com/resume.pdf"
          />
        </div>

        <Button
          type="submit"
          disabled={mutation.isPending}
          className="w-full gap-2"
        >
          {mutation.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {mutation.isPending ? "Saving..." : "Save Portfolio Info"}
        </Button>
      </form>
    </motion.div>
  );
}
