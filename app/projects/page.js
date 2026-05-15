"use client";

import { useState } from "react";
import styles from "./projects-page.module.css";
import { projects } from "@/data/projects";
import ProjectModal from "@/components/ProjectModal";

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.tag}>CASE STUDIES</span>
        <h1 className={styles.title}>Full Technical Projects</h1>
        <p className={styles.desc}>
          11 production projects across fleet telematics, automotive ERP,
          AI e-learning, healthcare, mobility, and US enterprise SaaS —
          for clients in Saudi Arabia, UAE, and the United States.
        </p>
      </section>

      <section className={styles.grid}>
        {projects.map((item) => (
          <article
            className={`${styles.card} cursor-pointer`}
            key={item.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedProject(item)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedProject(item);
              }
            }}
          >
            <h2 className={styles.cardTitle}>{item.title}</h2>
            <span className={styles.cardSubtitle}>{item.category}</span>
            <p className={styles.cardSummary}>{item.description}</p>
            <div className={styles.stack}>{item.tech.join(", ")}</div>
          </article>
        ))}
      </section>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
