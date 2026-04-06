'use client';
import styles from './HowItWorks.module.css';
import { motion } from 'framer-motion';
import { Search, Cog, Rocket } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <Search size={32} />,
      title: 'Analyze Your Process',
      description: 'We begin with a free session to map out which manual processes are the most time-consuming and have the highest potential for automation.'
    },
    {
      icon: <Cog size={32} />,
      title: 'Build Automation',
      description: 'I design and build custom software bots (RPA) that will securely execute instructions exactly as your staff would.'
    },
    {
      icon: <Rocket size={32} />,
      title: 'Deploy & Optimize',
      description: 'The bots start running automatically, 24/7. We monitor the results, calculate efficiency, and continuously maximize your time savings.'
    }
  ];

  return (
    <section id="how-it-works" className={`section ${styles.howSection}`}>
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className={styles.header}
        >
          <h2 className="section-title">How It Works</h2>
        </motion.div>

        <div className={styles.stepsContainer}>
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className={styles.stepCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className={styles.numberIndicator}>{index + 1}</div>
              <div className={styles.iconWrapper}>{step.icon}</div>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.desc}>{step.description}</p>
            </motion.div>
          ))}
          {/* Connector Line for Desktop */}
          <div className={styles.connectorLine}></div>
        </div>
      </div>
    </section>
  );
}
