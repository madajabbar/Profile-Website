'use client';
import styles from './TechStack.module.css';
import { motion } from 'framer-motion';

export default function TechStack() {
  const tools = [
    'UiPath', 
    'Automation Anywhere', 
    'Python', 
    'REST API',
    'SQL / Database',
    'Laiye Automation',
    'Power Automate',
    'AI',
    'Agentic Automation',
    'Agentic AI'
  ];

  return (
    <section className={`section ${styles.techSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.header}
        >
          <h2 className={styles.title}>Tools & Technologies</h2>
        </motion.div>

        {/* Marquee effect wrapper */}
        <div className={styles.marqueeWrapper}>
          <div className={styles.marquee}>
            {[...tools, ...tools, ...tools].map((tool, index) => (
              <div key={index} className={styles.techBadge}>
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
