import * as React from 'react';
import styles from './projects.module.css';
import Image from 'next/image';
import Link from 'next/link';

const impactProjects = [
  {
    image: "/ntsc2.jpg",
    tagline: "FLEET MANAGEMENT",
    heading: "Enroute Technologies",
    desc: "Engineered real-time logistics infrastructure handling thousands of concurrent telemetry streams. Powering KSA Vision 2030 Initiatives for national enterprise partners.",
    tags: ["REACT.JS", "TYPESCRIPT", "NODE.JS"]
  },
  {
    image: "/tabsera.jpg",
    tagline: "E-LEARNING PLATFORM",
    heading: "Smart Fusion",
    desc: "Developed a unified educational ecosystem focusing on accredited e-learning infrastructure and secure marketplace integrations for large-scale institutional deployments.",
    tags: ["NEXT.JS", "EXPRESS", "POSTGRESQL"]
  }
];

const otherProjects = [
  {
    heading: "Sianty",
    subheading: "Garage Software",
    desc: "Architected a comprehensive garage management system digitizing workshop operations, including vehicle maintenance tracking, automated job cards, and invoicing modules.",
  },
  {
    heading: "Medical Lens",
    subheading: "Financial Frauds Detection",
    desc: "Engineered a healthcare payment integrity solution to prevent Fraud, Waste, & Abuse (FWA) in medical claims using secure user management and GraphQL.",
  },
  {
    heading: "Tijari",
    subheading: "Ecommerce Platform",
    desc: "Built a multi-service digital ecosystem for online shopping, food delivery, and bill payments, designed for high-concurrency corporate and government client needs.",
  }
];

export default function Projects() {
  return (
    <section className={styles.impactSection} id="projects">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>FEATURED WORK</span>
          <h2 className={styles.sectionTitle}>The Impact Portfolio</h2>
          <div className={styles.authoritySeal}>UET Silver Medalist</div>
        </div>

        <div className={styles.projectsList}>
          {impactProjects.map((project, index) => {
            const isEven = index % 2 !== 0;
            return (
              <div key={index} className={`${styles.projectCard} ${isEven ? styles.projectCardReverse : ''}`}>
                <div className={styles.projectImageWrapper}>
                  <Image 
                    src={project.image} 
                    alt={project.heading} 
                    layout="fill" 
                    objectFit="cover" 
                    className={`${styles.projectImage} ${project.heading === "Smart Fusion" ? styles.sharpImage : ""}`} 
                  />
                  <div className={styles.imageOverlay}></div>
                </div>
                
                <div className={styles.projectContent}>
                  <div className={styles.projectMeta}>
                    <span className={styles.projectNumber}>0{index + 1}</span>
                    <span className={styles.projectTagline}>— {project.tagline}</span>
                  </div>
                  <h3 className={styles.projectHeading}>{project.heading}</h3>
                  <p className={styles.projectDesc}>{project.desc}</p>
                  <div className={styles.projectTags}>
                    {project.tags.map(tag => (
                      <span key={tag} className={styles.tag}>{tag}</span>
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
            {otherProjects.map((proj, idx) => (
              <div key={idx} className={styles.simpleCard}>
                <h4 className={styles.simpleTitle}>{proj.heading}</h4>
                <span className={styles.simpleTag}>{proj.subheading}</span>
                <p className={styles.simpleDesc}>{proj.desc}</p>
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
    </section>
  );
}