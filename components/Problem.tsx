'use client';
import styles from './Problem.module.css';
import { motion } from 'framer-motion';
import { CopyX, FileDigit, Timer, AlertTriangle } from 'lucide-react';

export default function Problem() {
  const problems = [
    {
      icon: <FileDigit size={32} />,
      title: 'Manual Data Entry',
      description: 'Spending hours every day transferring data from one system to another manually.'
    },
    {
      icon: <CopyX size={32} />,
      title: 'Repetitive Copy-Pasting',
      description: 'Boring, repetitive tasks that drain employee potential for more strategic work.'
    },
    {
      icon: <AlertTriangle size={32} />,
      title: 'Human Error',
      description: 'Typos and data-entry mistakes that lead to financial losses or compliance issues.'
    },
    {
      icon: <Timer size={32} />,
      title: 'Slower Processing',
      description: 'Slow SLAs because staff process documents sequentially instead of in parallel.'
    }
  ];

  return (
    <section id="problem" className={`section ${styles.problemSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Common Pain Points</h2>
        </motion.div>

        <div className="grid-2x2">
          {problems.map((prob, index) => (
            <motion.div 
              key={index}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.iconWrapper}>{prob.icon}</div>
              <h3 className={styles.cardTitle}>{prob.title}</h3>
              <p className={styles.cardDesc}>{prob.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
