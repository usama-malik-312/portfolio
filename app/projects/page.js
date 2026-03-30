"use client";

import styles from "./projects-page.module.css";

const caseStudies = [
  {
    title: "Enroute Technologies",
    subtitle: "Fleet & Telematics Infrastructure",
    summary:
      "Built high-throughput interfaces for real-time GPS intelligence and telemetry analytics, enabling operational clarity across mission-critical fleet workflows.",
    stack: "React.js, TypeScript, Node.js, WebSocket",
  },
  {
    title: "Smart Fusion",
    subtitle: "Accredited E-Learning Platform",
    summary:
      "Developed a unified educational ecosystem focusing on accredited e-learning infrastructure and secure marketplace integrations for large-scale institutional deployments.",
    stack: "Next.js, Express, PostgreSQL",
  },
  {
    title: "Sianty",
    subtitle: "Garage Operations System",
    summary:
      "Architected a comprehensive garage management system digitizing workshop operations, including vehicle maintenance tracking, automated job cards, and invoicing modules.",
    stack: "React.js, Node.js, MySQL",
  },
  {
    title: "Medical Lens",
    subtitle: "Fraud Detection & Claims Integrity",
    summary:
      "Engineered a healthcare payment integrity solution to prevent Fraud, Waste, & Abuse (FWA) in medical claims using secure user management and GraphQL.",
    stack: "React.js, GraphQL, Node.js, PostgreSQL",
  },
  {
    title: "Tijari",
    subtitle: "Multi-Service Commerce Ecosystem",
    summary:
      "Built a multi-service digital ecosystem for online shopping, food delivery, and bill payments, designed for high-concurrency corporate and government client needs.",
    stack: "Next.js, Express, PostgreSQL, Redis",
  },
];

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.tag}>CASE STUDIES</span>
        <h1 className={styles.title}>Full Technical Projects</h1>
        <p className={styles.desc}>
          Deep-dive snapshots of architecture, scale, and measurable outcomes
          delivered across enterprise and product environments.
        </p>
      </section>

      <section className={styles.grid}>
        {caseStudies.map((item) => (
          <article className={styles.card} key={item.title}>
            <h2 className={styles.cardTitle}>{item.title}</h2>
            <span className={styles.cardSubtitle}>{item.subtitle}</span>
            <p className={styles.cardSummary}>{item.summary}</p>
            <div className={styles.stack}>{item.stack}</div>
          </article>
        ))}
      </section>
    </main>
  );
}
