import React from "react";
import styles from "./skills.module.css";
import { Container } from "@mui/material";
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
  SiRecoil,
  SiMui,
  SiBootstrap,
  SiVite,
  SiSocketdotio,
  SiPostgresql,
  SiAxios,
  SiReactquery,
  SiVscodium,
  SiPostman,
  SiVercel,
  SiNotion,
  SiElm,
  SiWhatsapp,
  SiTwilio,
  SiGooglemaps,
  SiOpenstreetmap,
  SiMapbox,
  SiGmail,
} from "react-icons/si";
import { MdSpeed } from "react-icons/md";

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
          <div className={`${styles.bentoItem} ${styles.itemFrontend}`}>
            <h3 className={styles.itemTitle}>Frontend Ecosystem</h3>
            <p className={styles.itemDesc}>
              Crafting high-fidelity, responsive, and accessible user
              interfaces.
            </p>
            <div className={styles.skillList}>
              <SkillItem
                icon={SiJavascript}
                color="#F7DF1E"
                name="JavaScript"
              />
              <SkillItem
                icon={SiTypescript}
                color="#3178C6"
                name="TypeScript"
              />
              <SkillItem icon={SiReact} color="#61DAFB" name="React.js" />
              <SkillItem icon={SiNextdotjs} color="#F3F3F3" name="Next.js" />
              <SkillItem icon={SiRedux} color="#764ABC" name="Redux Toolkit" />
              <SkillItem icon={SiRecoil} color="#3578e5" name="Recoil" />
              <SkillItem
                icon={SiTailwindcss}
                color="#06B6D4"
                name="Tailwind CSS"
              />
              <SkillItem icon={SiMui} color="#007FFF" name="Material UI" />
              <SkillItem icon={SiBootstrap} color="#7952B3" name="Bootstrap" />
              <SkillItem icon={SiHtml5} color="#E34F26" name="HTML5" />
              <SkillItem icon={SiCss} color="#1572B6" name="CSS3" />
              <SkillItem icon={SiVite} color="#646CFF" name="Vite" />
              <SkillItem
                icon={SiSocketdotio}
                color="#010101"
                name="WebSockets"
              />
            </div>
          </div>

          <div className={`${styles.bentoItem} ${styles.itemBackend}`}>
            <h3 className={styles.itemTitle}>Backend Architecture</h3>
            <p className={styles.itemDesc}>
              Scalable server-side solutions and databases.
            </p>
            <div className={styles.skillList}>
              <SkillItem icon={SiNodedotjs} color="#339933" name="Node.js" />
              <SkillItem icon={SiExpress} color="#F3F3F3" name="Express.js" />
              <SkillItem icon={SiGraphql} color="#E10098" name="GraphQL" />
              <SkillItem icon={SiJavascript} color="#68A063" name="REST APIs" />
              <SkillItem icon={SiMysql} color="#4479A1" name="MySQL" />
              <SkillItem
                icon={SiPostgresql}
                color="#4169E1"
                name="PostgreSQL"
              />
              <SkillItem icon={SiMongodb} color="#47A248" name="MongoDB" />
              <SkillItem icon={SiAxios} color="#5A29E4" name="Axios" />
              <SkillItem
                icon={SiReactquery}
                color="#FF4154"
                name="React Query"
              />
            </div>
          </div>

          <div className={`${styles.bentoItem} ${styles.itemBackend}`}>
            <h3 className={styles.itemTitle}>Third-Party Integrations</h3>
            <p className={styles.itemDesc}>
              Government, mapping, messaging, and identity APIs wired into
              production UIs.
            </p>
            <div className={styles.skillList}>
              <SkillItem icon={SiJavascript} color="#C9A227" name="ZATCA" />
              <SkillItem icon={SiElm} color="#1293D8" name="ELM VIN" />
              <SkillItem
                icon={SiWhatsapp}
                color="#25D366"
                name="WhatsApp/Meta API"
              />
              <SkillItem icon={SiTwilio} color="#F22F46" name="Infobip" />
              <SkillItem
                icon={SiGooglemaps}
                color="#4285F4"
                name="Google Maps"
              />
              <SkillItem icon={SiOpenstreetmap} color="#7EBC6F" name="OSRM" />
              <SkillItem icon={SiMapbox} color="#000000" name="Mapbox" />
              <SkillItem
                icon={SiJavascript}
                color="#888888"
                name="Vincario VIN"
              />
              <SkillItem icon={SiGmail} color="#EA4335" name="Outlook SMTP" />
            </div>
          </div>

          <div className={`${styles.bentoItem} ${styles.itemPerformance}`}>
            <div className={styles.perfHeader}>
              <MdSpeed className={styles.perfIcon} />
              <h3 className={styles.itemTitle}>Performance Optimization</h3>
            </div>
            <ul className={styles.perfList}>
              <li>Debouncing & Throttling</li>
              <li>Memoization (useMemo / useCallback)</li>
              <li>Lazy Loading & Code Splitting</li>
              <li>React.memo & Virtual Lists</li>
              <li>WebSocket Optimisation</li>
            </ul>
          </div>

          <div className={`${styles.bentoItem} ${styles.itemTools}`}>
            <h3 className={styles.itemTitle}>Workflow</h3>
            <div className={styles.skillList}>
              <SkillItem icon={SiGit} color="#F05032" name="Git" />
              <SkillItem icon={SiGithub} color="#F3F3F3" name="GitHub" />
              <SkillItem icon={SiVscodium} color="#2F80ED" name="VS Code" />
              <SkillItem icon={SiPostman} color="#FF6C37" name="Postman" />
              <SkillItem icon={SiVercel} color="#F3F3F3" name="Vercel" />
              <SkillItem icon={SiNotion} color="#F3F3F3" name="Nifty" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
