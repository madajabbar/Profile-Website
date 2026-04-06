'use client';
import Link from 'next/link';
import styles from './Navbar.module.css';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      className={styles.navbar}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          Madajabbar <span className={styles.accent}>Palapa Hakim</span>
        </Link>
        <div className={styles.links}>
          <Link href="#contact" className={styles.ctaLink}>Get Free Analysis</Link>
        </div>
      </div>
    </motion.nav>
  );
}
