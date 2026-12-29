export type ProjectCategory = "All" | "Long-form" | "Short-form";

export interface VideoProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  videoUrl: string;
  tools: string[];
  metric?: string;
}

export const PROFILE = {
  name: "Pedro Ribeiro",
  role: "Video Editor for YouTube Creators",
  tagline:
    "I turn raw footage into clean, high-retention edits built on tight pacing, motion graphics, and sound design.",
  email: "pedrolopesribeiro2@gmail.com",
  twitterHandle: "@p3xxe_",
  twitterUrl: "https://x.com/p3xxe_",
  location: "Brazil • Working Worldwide",
  tools: [
    "Premiere Pro",
    "After Effects",
    "DaVinci Resolve",
    "Final Cut Pro",
  ],
};

export const PROJECTS: VideoProject[] = [
  {
    id: "video-1",
    title: "Edit 01",
    client: "Creator / Channel",
    category: "Long-form",
    description: "Retention-focused edit with clean motion graphics and pacing.",
    videoUrl: "https://www.youtube.com/embed/n2vI1D8FyZI",
    tools: ["Premiere Pro", "After Effects"],
    metric: "16:9 • Long-form",
  },
  {
    id: "video-2",
    title: "Edit 02",
    client: "Creator / Channel",
    category: "Long-form",
    description: "Story-driven cut with custom graphics and sound design.",
    videoUrl: "https://www.youtube.com/embed/t3R2fTf4tPU",
    tools: ["Premiere Pro", "After Effects"],
    metric: "16:9 • Long-form",
  },
  {
    id: "video-3",
    title: "Edit 03",
    client: "Creator / Channel",
    category: "Long-form",
    description: "Fast-paced YouTube breakdown with visual callouts.",
    videoUrl: "https://www.youtube.com/embed/YHZOzmZqQyM",
    tools: ["DaVinci Resolve"],
    metric: "16:9 • Long-form",
  },
  {
    id: "video-4",
    title: "Edit 04",
    client: "Creator / Channel",
    category: "Long-form",
    description: "Clean talking-head edit with dynamic B-roll and transitions.",
    videoUrl: "https://www.youtube.com/embed/1alUhz7zN9s",
    tools: ["Premiere Pro"],
    metric: "16:9 • Long-form",
  },
  {
    id: "video-5",
    title: "Edit 05",
    client: "Creator / Channel",
    category: "Long-form",
    description: "High-clarity tutorial edit with animated on-screen overlays.",
    videoUrl: "https://www.youtube.com/embed/akHsDC-DocI",
    tools: ["Final Cut Pro", "After Effects"],
    metric: "16:9 • Long-form",
  },
  {
    id: "video-6",
    title: "Short Edit 01",
    client: "Creator / Channel",
    category: "Short-form",
    description: "High-energy 9:16 vertical cut engineered to hook in 2 seconds.",
    videoUrl: "https://www.youtube.com/embed/mQNKu_POnWU",
    tools: ["Premiere Pro", "After Effects"],
    metric: "9:16 • Short-form",
  },
];