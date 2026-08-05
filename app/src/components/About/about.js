import * as React from 'react';
import Image from 'next/image'; // Assuming you're using Next.js's Image component for optimization
import styles from './about.module.css'; // Import the CSS module for styling
import { Container } from '@mui/material';
import { useEffect, useRef } from "react";

const experience = [
  {
    name: 'Enroute Technologies',
    url: 'https://enroutech.com/',
    date: 'Nov 2022 – Present',
    role: 'Front-End Developer',
    city: "Rawalpindi, PK",
    description: 'Fleet telematics, mobility platforms, and automotive ERP for KSA and UAE enterprise clients. Delivered DarbConnect, FleetOS, MobilityX, RxLink, VMS, Flotilla IoT, and Sianty.',
  },
  {
    name: 'Smart Fusion',
    url: 'https://smartfusion.co/',
    date: 'May 2022 – Oct 2022',
    role: 'Full Stack Developer',
    city: "Islamabad, PK",
    description: 'Built Tabsera end-to-end — an AI-powered e-learning platform with courses, 1-on-1 tutoring, AI tutors, gamification, and parent dashboards.',
  },
  {
    name: 'Zigron Inc',
    url: 'https://www.zigron.com/',
    date: 'Apr 2021 – Jul 2021',
    role: 'Full Stack Developer (Intern)',
    city: "Islamabad, PK",
    description: 'Built Medicalens — a healthcare FWA detection platform for insurance companies with secure role-based authentication.',
  },
];

const education = [
  { 
    degree: 'BSCS',
    date: '2017 - 2021', 
    university: 'UET Taxila' 
  },
];

const certifications = [
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    year: "2022",
    desc: "React, Node.js, Express, MongoDB, REST APIs, and cloud deployment.",
  },
  {
    title: "Certificate of Appreciation",
    issuer: "Enroute Technologies",
    year: "2024",
    desc: "Awarded for outstanding performance on mission-critical fleet and mobility platform delivery.",
  },
  {
    title: "Silver Medal — Academic Excellence",
    issuer: "UET Taxila",
    year: "2021",
    desc: "Top-tier graduate. CGPA 3.31/4.0.",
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
              I'm a Full Stack Developer with 4+ years delivering production systems for enterprise clients in Saudi Arabia, UAE, and the United States. I've built IoT-enabled fleet dashboards tracking thousands of vehicles in real time, a white-label GPS platform compatible with 2,000+ hardware devices, a UAE automotive workshop ERP, an AI-powered e-learning platform used across Pakistan and the Gulf, and a US truck dispatching tool — all shipped on schedule. I care about clean code, fast UIs, and software that non-technical users actually enjoy.
            </p>
            <div className={styles.section} ref={timelineRef}>
              <h3>Experience Timeline</h3>
              <ul className={styles.timeline}>
                {experience.map((item, index) => (
                  <li key={index} className={`${styles.expSection} ${styles.revealItem}`} data-reveal>
                    <div className={styles.expDiv}>
                      <div>
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
                          >
                            {item.name}
                          </a>
                        ) : (
                          item.name
                        )}
                      </div>
                      <div>{item.date}</div>
                    </div>
                    <div className={styles.expDiv}>
                      <div>{item.role}</div>
                      <div>{item.city}</div>
                    </div>
                    <div className={styles.expDiv}>
                      <div>{item.description}</div>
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

            <div className={styles.section}>
              <h3>Certifications & Awards</h3>
              <ul>
                {certifications.map((item, index) => (
                  <li key={index} className={styles.expSection}>
                    <div className={styles.expDiv}>
                      <div><strong>{item.title}</strong> - {item.issuer}</div>
                      <div>{item.year}</div>
                    </div>
                    <div className={styles.expDiv}>
                      <div>{item.desc}</div>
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
