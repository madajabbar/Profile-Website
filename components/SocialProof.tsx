'use client';
import styles from './SocialProof.module.css';
import { motion } from 'framer-motion';

export default function SocialProof() {
  const achievements = [
    { value: '15+', label: 'Enterprise Projects' },
    { value: '10k+', label: 'Hours Saved/Year' },
    { value: '100%', label: 'Delivery Rate' }
  ];

  return (
    <section className={`section ${styles.proofSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className={styles.header}
        >
          <p className={styles.subtitle}>TRUSTED BY BUSINESSES TO AUTOMATE THEIR WORKFLOW</p>
        </motion.div>

        <div className={styles.statsContainer}>
          {achievements.map((stat, index) => (
            <motion.div 
              key={index}
              className={styles.statBox}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <h3 className={styles.value}>{stat.value}</h3>
              <p className={styles.label}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
