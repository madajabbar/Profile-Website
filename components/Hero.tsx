'use client';
import styles from './Hero.module.css';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Bot } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className={styles.heroSection}>
      <div className={styles.glowLayer}></div>
      <div className={styles.gridPattern}></div>
      
      <motion.div 
        className={`container ${styles.heroContainer}`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className={styles.badge}>
          <Bot size={18} className={styles.badgeIcon} />
          <span>Automation Consultant & RPA Specialist</span>
        </motion.div>
        
        <motion.h1 variants={itemVariants} className={styles.headline}>
          <span style={{fontSize: '0.45em', display: 'block', color: 'var(--color-text-secondary)', marginBottom: '0.5rem', fontWeight: 600}}>MADAJABBAR PALAPA HAKIM</span>
          If your work is still manual,<br/>
          <span className={styles.highlight}>I can save you time & cost.</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className={styles.outcome}>
          Save up to 70% of manual work in weeks, not months.
        </motion.p>
        
        <motion.p variants={itemVariants} className={styles.subheadline}>
          Helping business owners and operational teams automate time-consuming manual processes, so you can focus on what matters most.
        </motion.p>
        
        <motion.div variants={itemVariants} className={styles.ctaWrapper}>
          <div className={styles.ctaGroup}>
            <Link href="#contact" className={styles.primaryBtn}>
              Get Free Automation Analysis <ArrowRight size={18} />
            </Link>
          </div>
          <span className={styles.urgencyText}>*Free consultation (limited availability this week)</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
