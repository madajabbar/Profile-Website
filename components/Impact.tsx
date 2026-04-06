'use client';
import styles from './Impact.module.css';
import { motion } from 'framer-motion';

export default function Impact() {
  const stats = [
    { value: '70%', label: 'Faster Processing' },
    { value: '30%', label: 'Cost Reduction' },
    { value: '100%', label: 'Data Accuracy' },
    { value: '24/7', label: 'Continuous Operation' }
  ];

  return (
    <section className={`section ${styles.impactSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className={styles.header}
        >
          <p className={styles.impactContext}>*Based on real automation projects delivered</p>
        </motion.div>

        <div className={styles.statsContainer}>
          {stats.map((stat, index) => (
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
