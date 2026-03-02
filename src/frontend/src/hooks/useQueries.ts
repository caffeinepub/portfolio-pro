import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalBlob } from "../backend";
import type {
  FileItem,
  PortfolioDataBundle,
  PortfolioInfo,
  Project,
  Skill,
  SocialLink,
  Video,
} from "../backend.d";
import { useActor } from "./useActor";

// ─── Portfolio Bundle ─────────────────────────────────────────────────────────

export function usePortfolioData() {
  const { actor, isFetching } = useActor();
  return useQuery<PortfolioDataBundle>({
    queryKey: ["portfolioData"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getFullPortfolioData();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

// ─── Admin check ─────────────────────────────────────────────────────────────

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

// ─── Portfolio Info ───────────────────────────────────────────────────────────

export function useSetPortfolioInfo() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      tagline: string;
      bio: string;
      profileImageUrl: string;
      resumeUrl: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const profileImage = data.profileImageUrl
        ? ExternalBlob.fromURL(data.profileImageUrl)
        : null;
      const resume = data.resumeUrl
        ? ExternalBlob.fromURL(data.resumeUrl)
        : null;
      await actor.setPortfolioInfo(
        data.name,
        data.tagline,
        data.bio,
        profileImage,
        resume,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export function useCreateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      imageUrl: string;
      liveUrl: string;
      githubUrl: string;
      tags: string[];
      displayOrder: number;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const image = data.imageUrl ? ExternalBlob.fromURL(data.imageUrl) : null;
      return actor.createProject(
        data.title,
        data.description,
        image,
        data.liveUrl,
        data.githubUrl,
        data.tags,
        BigInt(data.displayOrder),
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useUpdateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      title: string;
      description: string;
      imageUrl: string;
      liveUrl: string;
      githubUrl: string;
      tags: string[];
      displayOrder: number;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const image = data.imageUrl ? ExternalBlob.fromURL(data.imageUrl) : null;
      await actor.updateProject(
        data.id,
        data.title,
        data.description,
        image,
        data.liveUrl,
        data.githubUrl,
        data.tags,
        BigInt(data.displayOrder),
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useDeleteProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.deleteProject(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

// ─── Videos ───────────────────────────────────────────────────────────────────

export function useCreateVideo() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      videoUrl: string;
      thumbnailUrl: string;
      category: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const thumbnail = data.thumbnailUrl
        ? ExternalBlob.fromURL(data.thumbnailUrl)
        : null;
      return actor.createVideo(
        data.title,
        data.description,
        data.videoUrl,
        thumbnail,
        data.category,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useUpdateVideo() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      title: string;
      description: string;
      videoUrl: string;
      thumbnailUrl: string;
      category: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const thumbnail = data.thumbnailUrl
        ? ExternalBlob.fromURL(data.thumbnailUrl)
        : null;
      await actor.updateVideo(
        data.id,
        data.title,
        data.description,
        data.videoUrl,
        thumbnail,
        data.category,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useDeleteVideo() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.deleteVideo(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

// ─── Files ────────────────────────────────────────────────────────────────────

export function useCreateFile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      description: string;
      fileUrl: string;
      fileType: string;
      fileSize: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const file = ExternalBlob.fromURL(data.fileUrl);
      return actor.createFile(
        data.name,
        data.description,
        file,
        data.fileType,
        data.fileSize,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useUpdateFile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      name: string;
      description: string;
      fileUrl: string;
      fileType: string;
      fileSize: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const file = ExternalBlob.fromURL(data.fileUrl);
      await actor.updateFile(
        data.id,
        data.name,
        data.description,
        file,
        data.fileType,
        data.fileSize,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useDeleteFile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.deleteFile(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

// ─── Skills ───────────────────────────────────────────────────────────────────

export function useCreateSkill() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      level: number;
      category: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createSkill(data.name, BigInt(data.level), data.category);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useUpdateSkill() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      name: string;
      level: number;
      category: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.updateSkill(
        data.id,
        data.name,
        BigInt(data.level),
        data.category,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useDeleteSkill() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.deleteSkill(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

// ─── Social Links ─────────────────────────────────────────────────────────────

export function useCreateSocialLink() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      platform: string;
      url: string;
      iconName: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createSocialLink(data.platform, data.url, data.iconName);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useUpdateSocialLink() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      platform: string;
      url: string;
      iconName: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.updateSocialLink(
        data.id,
        data.platform,
        data.url,
        data.iconName,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

export function useDeleteSocialLink() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.deleteSocialLink(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["portfolioData"] }),
  });
}

// Re-export types for convenience
export type {
  Project,
  Video,
  FileItem,
  Skill,
  SocialLink,
  PortfolioInfo,
  PortfolioDataBundle,
};
