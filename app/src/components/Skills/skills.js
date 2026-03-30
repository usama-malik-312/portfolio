import React from 'react';
import styles from './skills.module.css';
import { Container } from '@mui/material';
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiRedux,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiGraphql,
  SiGit,
  SiGithub,
  SiHeroku
} from 'react-icons/si';
import { MdSpeed } from 'react-icons/md';

const SkillItem = ({ icon: Icon, color, name }) => (
  <div className={styles.skillItem}>
    <Icon className={styles.skillIcon} style={{ color }} />
    <span className={styles.skillName}>{name}</span>
  </div>
);

export default function Skills() {
  return (
    <section className={styles.skillsSection} id="skills">
      <Container maxWidth="lg">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>TECHNICAL ARSENAL</span>
          <h2 className={styles.sectionTitle}>What I Bring to the Table</h2>
        </div>

        <div className={styles.bentoGrid}>
          {/* Frontend Ecosystem - Large Item */}
          <div className={`${styles.bentoItem} ${styles.itemFrontend}`}>
            <h3 className={styles.itemTitle}>Frontend Ecosystem</h3>
            <p className={styles.itemDesc}>Crafting high-fidelity, responsive, and accessible user interfaces.</p>
            <div className={styles.skillList}>
              <SkillItem icon={SiJavascript} color="#F7DF1E" name="JavaScript" />
              <SkillItem icon={SiTypescript} color="#3178C6" name="TypeScript" />
              <SkillItem icon={SiReact} color="#61DAFB" name="React.js" />
              <SkillItem icon={SiNextdotjs} color="#F3F3F3" name="Next.js" />
              <SkillItem icon={SiRedux} color="#764ABC" name="Redux" />
              <SkillItem icon={SiCss} color="#1572B6" name="CSS3" />
              <SkillItem icon={SiHtml5} color="#E34F26" name="HTML5" />
              <SkillItem icon={SiTailwindcss} color="#06B6D4" name="Tailwind CSS" />
            </div>
          </div>

          {/* Backend Architecture */}
          <div className={`${styles.bentoItem} ${styles.itemBackend}`}>
            <h3 className={styles.itemTitle}>Backend Architecture</h3>
            <p className={styles.itemDesc}>Scalable server-side solutions and databases.</p>
            <div className={styles.skillList}>
              <SkillItem icon={SiNodedotjs} color="#339933" name="Node.js" />
              <SkillItem icon={SiExpress} color="#F3F3F3" name="Express.js" />
              <SkillItem icon={SiGraphql} color="#E10098" name="GraphQL" />
              <SkillItem icon={SiMysql} color="#4479A1" name="MySQL" />
              <SkillItem icon={SiMongodb} color="#47A248" name="MongoDB" />
            </div>
          </div>

          {/* Performance & Security Outcomes */}
          <div className={`${styles.bentoItem} ${styles.itemPerformance}`}>
            <div className={styles.perfHeader}>
              <MdSpeed className={styles.perfIcon} />
              <h3 className={styles.itemTitle}>Performance Optimization</h3>
            </div>
            <ul className={styles.perfList}>
              <li>Debouncing & Throttling</li>
              <li>Memoization (useMemo)</li>
              <li>Lazy Loading / Code Splitting</li>
              <li>Secure API Design</li>
            </ul>
          </div>

          {/* DevOps & Tools */}
          <div className={`${styles.bentoItem} ${styles.itemTools}`}>
            <h3 className={styles.itemTitle}>Workflow</h3>
            <div className={styles.skillList}>
              <SkillItem icon={SiGit} color="#F05032" name="Git" />
              <SkillItem icon={SiGithub} color="#F3F3F3" name="GitHub CI/CD" />
              <SkillItem icon={SiHeroku} color="#430098" name="Heroku" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}