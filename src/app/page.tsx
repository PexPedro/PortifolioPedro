"use client";

import { useState } from "react";
import {
  Play,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  X,
  Film,
  Sparkles,
  Volume2,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type VideoProject,
} from "@/data/projects";

const CATEGORIES: ProjectCategory[] = ["All", "Long-form", "Short-form"];

function getYoutubeThumbnail(embedUrl: string) {
  const id = embedUrl.split("/embed/")[1]?.split("?")[0];
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "";
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const longFormProjects = filteredProjects.filter(
    (p) => p.category === "Long-form"
  );
  const shortFormProjects = filteredProjects.filter(
    (p) => p.category === "Short-form"
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Subtle top glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.06),_transparent_70%)]" />

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-900/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="text-sm font-semibold tracking-tight text-zinc-100"
          >
            {PROFILE.name}
            <span className="ml-2 hidden text-xs font-normal text-zinc-500 sm:inline">
              / Video Editor
            </span>
          </a>

          <nav className="flex items-center gap-6 text-xs text-zinc-400">
            <a href="#work" className="transition hover:text-zinc-100">
              Work
            </a>
            <a href="#stack" className="transition hover:text-zinc-100">
              Stack
            </a>
            <a
              href="#contact"
              className="rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1.5 font-medium text-zinc-100 transition hover:border-zinc-700 hover:bg-zinc-800"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-20 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available for freelance & monthly retainers
          </div>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl sm:leading-[1.08]">
            {PROFILE.role}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              View Portfolio
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Email copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  Copy Email
                </>
              )}
            </button>

            <a
              href={PROFILE.twitterUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800/80 px-4 py-2.5 text-sm text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-100"
            >
              X {PROFILE.twitterHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Work Section */}
        <section id="work" className="border-t border-zinc-900 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
                Selected Work
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                5 horizontal edits & 1 vertical cut. Click any card to watch.
              </p>
            </div>

            <div className="inline-flex rounded-full border border-zinc-800 bg-zinc-900/70 p-1">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    activeCategory === category
                      ? "bg-zinc-100 text-zinc-950"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Long-form Grid (5 Horizontal) */}
          {longFormProjects.length > 0 && (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {longFormProjects.map((project, idx) => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40 text-left transition hover:border-zinc-600 hover:bg-zinc-900/80"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                    <img
                      src={getYoutubeThumbnail(project.videoUrl)}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 transition group-hover:bg-black/20">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-zinc-950/75 text-zinc-100 backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-zinc-100 group-hover:text-zinc-950">
                        <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                      </span>
                    </div>
                    <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-zinc-200 uppercase backdrop-blur-sm">
                      0{idx + 1} • 16:9
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-medium text-zinc-100">
                        {project.title}
                      </h3>
                      <span className="text-[11px] text-zinc-500">
                        {project.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5 pt-1">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 text-[10px] text-zinc-400"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Short-form Showcase (1 Vertical) */}
          {shortFormProjects.length > 0 && (
            <div className="mt-10">
              <div className="mb-4 text-xs font-medium tracking-wider text-zinc-500 uppercase">
                Short-form • Vertical (9:16)
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {shortFormProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40 text-left transition hover:border-zinc-600 hover:bg-zinc-900/80"
                  >
                    <div className="relative aspect-[9/12] w-full overflow-hidden bg-zinc-900">
                      <img
                        src={getYoutubeThumbnail(project.videoUrl)}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 transition group-hover:bg-black/20">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-zinc-950/75 text-zinc-100 backdrop-blur-sm transition group-hover:scale-105 group-hover:bg-zinc-100 group-hover:text-zinc-950">
                          <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                        </span>
                      </div>
                      <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-zinc-200 uppercase backdrop-blur-sm">
                        9:16 • Vertical
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-medium text-zinc-100">
                          {project.title}
                        </h3>
                        <span className="text-[11px] text-zinc-500">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {project.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 text-[10px] text-zinc-400"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Capabilities & Stack */}
        <section id="stack" className="border-t border-zinc-900 py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
            What I bring to every edit
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-5">
              <Film className="h-4 w-4 text-zinc-300" />
              <h3 className="mt-3 text-sm font-medium text-zinc-100">
                Pacing & Storytelling
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Strong hooks, zero dead air, and intentional cuts designed to
                keep viewers watching past the intro.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-5">
              <Sparkles className="h-4 w-4 text-zinc-300" />
              <h3 className="mt-3 text-sm font-medium text-zinc-100">
                Motion Graphics
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Clean visual callouts, animated numbers, UI highlights, and
                minimal overlays that support your message.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-5">
              <Volume2 className="h-4 w-4 text-zinc-300" />
              <h3 className="mt-3 text-sm font-medium text-zinc-100">
                Sound Design
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Balanced dialogue, subtle SFX, and clean audio transitions so
                every video feels crisp and professional.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs text-zinc-500">Tools:</span>
            {PROFILE.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-zinc-900 py-20">
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-8 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
              Need an editor for your next video?
            </h2>
            <p className="mt-2 max-w-lg text-sm text-zinc-400">
              Send me a link to your channel or raw footage. I’m happy to cut a
              quick sample so you can see the style before committing.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-zinc-200 transition hover:bg-zinc-800"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-400" />
                    Copy
                  </>
                )}
              </button>

              <a
                href={PROFILE.twitterUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 px-4 py-2.5 text-sm text-zinc-300 transition hover:border-zinc-600 hover:text-zinc-100"
              >
                DM on X ({PROFILE.twitterHandle})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-900 py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 text-xs text-zinc-500">
          <span>© 2026 {PROFILE.name}</span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>

      {/* Video Player Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className={`relative w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl ${
              selectedProject.category === "Short-form"
                ? "max-w-sm"
                : "max-w-4xl"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
              <div>
                <h3 className="text-sm font-medium text-zinc-100">
                  {selectedProject.title}
                </h3>
                <p className="text-[11px] text-zinc-500">
                  {selectedProject.category} •{" "}
                  {selectedProject.tools.join(", ")}
                </p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-full p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`w-full bg-black ${
                selectedProject.category === "Short-form"
                  ? "aspect-[9/16]"
                  : "aspect-video"
              }`}
            >
              <iframe
                src={selectedProject.videoUrl}
                title={selectedProject.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}