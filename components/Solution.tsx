'use client';
import styles from './Solution.module.css';
import { motion } from 'framer-motion';
import { Code2, Workflow, Wrench, Plug } from 'lucide-react';

export default function Solution() {
  const solutions = [
    {
      icon: <Code2 size={24} />,
      title: 'RPA Development',
      description: 'Building robust automated workflows using enterprise tools like UiPath & Automation Anywhere.'
    },
    {
      icon: <Workflow size={24} />,
      title: 'Business Process Analysis',
      description: 'Identifying bottlenecks and mapping out manual processes for maximum automation readiness.'
    },
    {
      icon: <Plug size={24} />,
      title: 'Workflow Automation & Optimization',
      description: 'Streamlining complex, multi-step tasks to run faster, cheaper, and with zero human error.'
    },
    {
      icon: <Wrench size={24} />,
      title: 'System Integration',
      description: 'Connecting disjointed legacy systems via APIs, custom scripts, or UI automation.'
    }
  ];

  return (
    <section id="solution" className="section">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className={styles.header}
        >
          <h2 className="section-title">Solutions & Services</h2>
          <p className={styles.subtitle}>
            Transforming error-prone manual processes into automated systems that run smoothly, 24/7.
          </p>
        </motion.div>

        <div className="grid-4x1">
          {solutions.map((sol, index) => (
            <motion.div 
              key={index}
              className={styles.solutionCard}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className={styles.iconWrapper}>{sol.icon}</div>
              <h3 className={styles.title}>{sol.title}</h3>
              <p className={styles.desc}>{sol.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
