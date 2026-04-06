'use client';
import styles from './Portfolio.module.css';
import { motion } from 'framer-motion';

export default function Portfolio() {
  const projects = [
    {
      title: 'Finance Data Reconciliation Automation',
      role: 'RPA Developer & Automation Consultant',
      impact: [
        'Reduced manual reconciliation time by 120 hours/month',
        'Achieved 100% data accuracy without manual errors'
      ]
    },
    {
      title: 'Automated Invoice Processing',
      role: 'RPA Developer',
      impact: [
        'Decreased processing time from 10 minutes to 30 seconds per invoice',
        'Streamlined multi-format PDF extraction directly to ERP'
      ]
    }
  ];

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Case Studies & Results</h2>
        </motion.div>

        <div className={styles.portfolioGrid}>
          {projects.map((proj, index) => (
            <motion.div 
              key={index}
              className={styles.projectCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <h3 className={styles.projectTitle}>{proj.title}</h3>
              
              <div className={styles.contentGroup}>
                <span className={styles.label}>PROJECT:</span>
                <p className={styles.text}>{proj.title}</p>
              </div>
              
              <div className={styles.contentGroup}>
                <span className={styles.label}>ROLE:</span>
                <p className={styles.text}>{proj.role}</p>
              </div>
              
              <div className={styles.resultGroup}>
                <span className={styles.resultLabel}>IMPACT ✨</span>
                <ul className={styles.impactList}>
                  {proj.impact.map((imp, idx) => (
                    <li key={idx} className={styles.resultText}>- {imp}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
