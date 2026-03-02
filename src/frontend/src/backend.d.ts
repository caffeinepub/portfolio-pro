import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Video {
    id: bigint;
    title: string;
    thumbnail?: ExternalBlob;
    description: string;
    category: string;
    videoUrl: string;
}
export interface FileItem {
    id: bigint;
    file: ExternalBlob;
    name: string;
    description: string;
    fileSize: string;
    fileType: string;
}
export interface PortfolioInfo {
    bio: string;
    resume?: ExternalBlob;
    tagline: string;
    profileImage?: ExternalBlob;
    name: string;
}
export interface Skill {
    id: bigint;
    name: string;
    level: bigint;
    category: string;
}
export interface SocialLink {
    id: bigint;
    url: string;
    platform: string;
    iconName: string;
}
export interface Project {
    id: bigint;
    title: string;
    displayOrder: bigint;
    tags: Array<string>;
    description: string;
    githubUrl: string;
    liveUrl: string;
    image?: ExternalBlob;
}
export interface PortfolioDataBundle {
    files: Array<FileItem>;
    portfolioInfo?: PortfolioInfo;
    projects: Array<Project>;
    socialLinks: Array<SocialLink>;
    skills: Array<Skill>;
    videos: Array<Video>;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createFile(name: string, description: string, file: ExternalBlob, fileType: string, fileSize: string): Promise<FileItem>;
    createProject(title: string, description: string, image: ExternalBlob | null, liveUrl: string, githubUrl: string, tags: Array<string>, displayOrder: bigint): Promise<Project>;
    createSkill(name: string, level: bigint, category: string): Promise<Skill>;
    createSocialLink(platform: string, url: string, iconName: string): Promise<SocialLink>;
    createVideo(title: string, description: string, videoUrl: string, thumbnail: ExternalBlob | null, category: string): Promise<Video>;
    deleteFile(id: bigint): Promise<void>;
    deleteProject(id: bigint): Promise<void>;
    deleteSkill(id: bigint): Promise<void>;
    deleteSocialLink(id: bigint): Promise<void>;
    deleteVideo(id: bigint): Promise<void>;
    getAllFiles(): Promise<Array<FileItem>>;
    getAllProjects(): Promise<Array<Project>>;
    getAllSkills(): Promise<Array<Skill>>;
    getAllSocialLinks(): Promise<Array<SocialLink>>;
    getAllVideos(): Promise<Array<Video>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFile(id: bigint): Promise<FileItem | null>;
    getFullPortfolioData(): Promise<PortfolioDataBundle>;
    getPortfolioInfo(): Promise<PortfolioInfo | null>;
    getProject(id: bigint): Promise<Project | null>;
    getSkill(id: bigint): Promise<Skill | null>;
    getSocialLink(id: bigint): Promise<SocialLink | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getVideo(id: bigint): Promise<Video | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setPortfolioInfo(name: string, tagline: string, bio: string, profileImage: ExternalBlob | null, resume: ExternalBlob | null): Promise<void>;
    updateFile(id: bigint, name: string, description: string, file: ExternalBlob, fileType: string, fileSize: string): Promise<void>;
    updateProject(id: bigint, title: string, description: string, image: ExternalBlob | null, liveUrl: string, githubUrl: string, tags: Array<string>, displayOrder: bigint): Promise<void>;
    updateSkill(id: bigint, name: string, level: bigint, category: string): Promise<void>;
    updateSocialLink(id: bigint, platform: string, url: string, iconName: string): Promise<void>;
    updateVideo(id: bigint, title: string, description: string, videoUrl: string, thumbnail: ExternalBlob | null, category: string): Promise<void>;
}
