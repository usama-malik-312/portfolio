"use client";

import { useState } from "react";
import styles from "./projects.module.css";
import Image from "next/image";
import Link from "next/link";
import { featuredProjects, otherProjects } from "@/data/projects";
import ProjectModal from "@/components/ProjectModal";

function taglineFromLabel(label) {
  const parts = label.split("—");
  if (parts.length < 2) return label.trim();
  return `— ${parts.slice(1).join("—").trim()}`;
}

function cardPreviewText(description) {
  const first = description.split(".")[0]?.trim() || description;
  if (first.length <= 120) return first;
  return `${first.slice(0, 120).trim()}…`;
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className={styles.impactSection} id="projects">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>FEATURED WORK</span>
          <h2 className={styles.sectionTitle}>The Impact Portfolio</h2>
          <div className={styles.authoritySeal}>UET Silver Medalist</div>
        </div>

        <div className={styles.projectsList}>
          {featuredProjects.map((project, index) => {
            const isEven = index % 2 !== 0;
            const coverSrc = project.images[0] || "/ntsc2.jpg";
            return (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`${styles.projectCard} ${isEven ? styles.projectCardReverse : ""} cursor-pointer`}
              >
                <div className={styles.projectImageWrapper}>
                  <Image
                    src={coverSrc}
                    alt={project.title}
                    layout="fill"
                    objectFit="cover"
                    className={`${styles.projectImage} ${index === 1 ? styles.sharpImage : ""}`}
                  />
                  <div className={styles.imageOverlay}></div>
                </div>

                <div className={styles.projectContent}>
                  <div className={styles.projectMeta}>
                    <span className={styles.projectNumber}>
                      0{project.homepageOrder ?? index + 1}
                    </span>
                    <span className={styles.projectTagline}>
                      {taglineFromLabel(project.label)}
                    </span>
                  </div>
                  <h3 className={styles.projectHeading}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>
                  <div className={styles.projectTags}>
                    {project.tech.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.gridSection}>
          <h3 className={styles.gridSectionTitle}>Other Notable Works</h3>
          <div className={styles.otherProjectsGrid}>
            {otherProjects.map((proj) => (
              <div
                key={proj.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProject(proj)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(proj);
                  }
                }}
                className={`${styles.simpleCard} cursor-pointer`}
              >
                <h4 className={styles.simpleTitle}>{proj.title}</h4>
                <span className={styles.simpleTag}>{proj.category}</span>
                <p className={styles.simpleDesc}>
                  {cardPreviewText(proj.description)}
                </p>
                <div className={styles.projectTags}>
                  {proj.tech.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className={styles.viewAllWrap}>
            <Link href="/projects" className={styles.viewAllButton}>
              View All Projects
            </Link>
          </div>
        </div>
      </div>
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
