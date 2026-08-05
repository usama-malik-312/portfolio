import React from "react";
import Image from "next/image";
import styles from "./hero.module.css";
import { Link as ScrollLink } from "react-scroll";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import { Button } from "@mui/material";

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        {/* Left Side: Heavy Typography */}
        <div className={styles.contentLeft}>
          <div className={styles.availability}>
            <span className={styles.dot}></span>
            <span>OPEN TO REMOTE OPPORTUNITIES — 2026</span>
          </div>

          <h1 className={styles.headline}>
            <span>Usama Bin Tahir</span>
            <br />
            <span className={styles.headlineDash}>— </span>
            <em className={styles.italicSerif}>Building Products That</em>
            <br />
            <span>Work at Scale.</span>
          </h1>

          <p className={styles.description}>
            Full Stack Developer with 4+ years across fleet telematics,
            automotive ERP, AI-powered e-learning, and US enterprise SaaS — for
            clients in Saudi Arabia, UAE, and the United States.
          </p>

          <div className={styles.heroCtaRow}>
            <ScrollLink to="contact" smooth={true} duration={500} offset={-70}>
              <button className={styles.heroButton}>Get In Touch</button>
            </ScrollLink>
            <Button
              startIcon={<DownloadRoundedIcon />}
              href="/Usama_bin_Tahir, Resume.pdf"
              download="Usama_bin_Tahir, Resume.pdf"
              className={styles.buttonResume}
            >
              Access Full CV (PDF)
            </Button>
          </div>

          <div className={styles.scrollIndicator}>
            <span className={styles.scrollText}>SCROLL TO EXPLORE</span>
            <span className={styles.scrollLine}></span>
          </div>
        </div>

        {/* Right Side: Headshot & Badge */}
        <div className={styles.contentRight}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageGlow}></div>
            <Image
              src="/u3.jpg"
              alt="Usama Bin Tahir"
              layout="fill"
              objectFit="cover"
              objectPosition="center"
              className={styles.headshot}
            />

            {/* Elite Recognition Badge */}
            <div className={styles.glassBadge}>
              <div className={styles.badgeIcon}>🥈</div>
              <div className={styles.badgeText}>
                <strong>Silver Medalist</strong>
                <span>@ UET</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
