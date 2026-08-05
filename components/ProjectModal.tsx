"use client";

import "./project-modal.css";

import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    setImgIndex(0);
  }, [project]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    if (project) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  if (!project) return null;

  const hasMultipleImages = project.images.length > 1;

  return (
    <div
      className="fixed inset-0 z-[10050] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0a0a0a] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-[#0a0a0a] text-base font-semibold text-white shadow-lg transition hover:bg-[#1a1a1a]"
          aria-label="Close modal"
          type="button"
        >
          ✕
        </button>

        <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl bg-[#111]">
          {project.images.length > 0 ? (
            <>
              <img
                src={project.images[imgIndex]}
                alt={`${project.title} screenshot ${imgIndex + 1}`}
                className="h-full w-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Crect width='100%25' height='100%25' fill='%23111'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dominant-baseline='middle' font-family='Arial' font-size='16' fill='%23444'%3EAdd screenshots to /public/projects/" +
                    project.id +
                    "/%3C/text%3E%3C/svg%3E";
                }}
              />
              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setImgIndex((i) => (i === 0 ? project.images.length - 1 : i - 1))
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black/90 transition"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() => setImgIndex((i) => (i + 1) % project.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black/90 transition"
                  >
                    ›
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 rounded-full bg-black/50 px-2 py-1.5">
                    {project.images.map((_, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setImgIndex(i)}
                        className={`h-1.5 rounded-full transition-all ${i === imgIndex ? "w-5 bg-white" : "w-1.5 bg-white/40"}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-white/30 text-sm">
              No images yet — add screenshots to /public/projects/{project.id}/
            </div>
          )}
        </div>

        <div className="p-6 space-y-5">
          <div>
            <p className="mb-1 text-xs font-semibold tracking-widest text-white/40 uppercase">
              {project.label}
            </p>
            <h2 className="text-2xl font-bold text-white">{project.title}</h2>
            <p className="mt-1 text-sm text-white/50">{project.client}</p>
          </div>

          <p className="text-sm leading-relaxed text-white/70">{project.description}</p>

          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-white/40">My Role</p>
            <p className="text-sm text-white/80">{project.myRole}</p>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-white/40">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
              >
                <span>↗</span> Visit Live Site
              </a>
            ) : (
              <span className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/40 cursor-not-allowed">
                🔒 Internal Project
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/60 transition hover:border-white/40 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
