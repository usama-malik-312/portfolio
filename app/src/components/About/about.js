import * as React from 'react';
import Image from 'next/image'; // Assuming you're using Next.js's Image component for optimization
import styles from './about.module.css'; // Import the CSS module for styling
import { Container } from '@mui/material';
import { useEffect, useRef } from "react";

const experience = [
  {
    name: 'Enroutech Technologies', 
    date: 'Nov 2022 - Present',
    role: 'FrontEnd Developer',
    city: "Rawalpindi"
  },
  { 
    name: 'Smart Fusion', 
    date: 'May 2022 - Oct 2022', 
    role: 'Full Stack Developer',
    city: "Islamabad"
  },
  { 
    name: 'Zigron',
    date: 'April 2021 - July 2021',
    role: 'Intern Full Stack',
    city: "Islamabad"
  },
];

const education = [
  { 
    degree: 'BSCS',
    date: '2017 - 2021', 
    university: 'UET Taxila' 
  },
];

export default function About() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const items = timelineRef.current?.querySelectorAll("[data-reveal]");
    if (!items?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealed);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.aboutMain}>
      <Container maxWidth="lg">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>CAREER ARC</span>
          <h2 className={styles.sectionTitle}>Professional Narrative</h2>
        </div>
        <div className={styles.about}>
          <div className={styles.imageContainer}>
            <div className={styles.imagediv}>
              <Image
                src="/usamaAboutNew.JPG" // Update with the actual path to your image
                // src="/usamacar.jpeg" // Update with the actual path to your image
                alt="About Image"
                layout="responsive"
                width={550}
                height={330}
                className={styles.aboutImg}
              />
            </div>
          </div>
          <div className={styles.description}>
            <p>
              I build resilient product systems where front-end experience meets measurable business outcomes. From real-time fleet interfaces to education platforms, I focus on translating complex workflows into reliable and human-centered digital products.
            </p>
            <div className={styles.section} ref={timelineRef}>
              <h3>Experience Timeline</h3>
              <ul className={styles.timeline}>
                {experience.map((item, index) => (
                  <li key={index} className={`${styles.expSection} ${styles.revealItem}`} data-reveal>
                    <div className={styles.expDiv}>
                      <div>{item.name}</div>
                      <div>{item.date}</div>
                    </div>
                    <div className={styles.expDiv}>
                      <div>{item.role}</div>
                      <div>{item.city}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.section}>
              <h3>Education</h3>
              <ul>
                {education.map((item, index) => (
                  <li key={index} className={styles.expSection}>
                    <div className={styles.expDiv}>
                      <div><strong>{item.degree}</strong> - {item.university}</div>  
                      <div>{item.date}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
