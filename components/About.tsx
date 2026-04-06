'use client';
import styles from './About.module.css';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const experiences = [
    'RPA Developer & Technical Consultant',
    'Process automation & Workflow optimization',
    'Business efficiency improvement',
  ];

  return (
    <section id="about" className={`section ${styles.aboutSection}`}>
      <div className={`container ${styles.aboutGrid}`}>
        
        <motion.div 
          className={styles.textContent}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.secLabel}>About Me</span>
          <h2 className={styles.title}>
            Madajabbar <br/>
            <span className={styles.highlight}>Palapa Hakim</span>.
          </h2>
          <div className={styles.description}>
            <p style={{marginBottom: '1rem'}}>
              I’m an Automation Consultant and RPA Developer with hands-on experience in designing and implementing automation solutions for business processes.
            </p>
            <p style={{marginBottom: '1rem'}}>
              I specialize in identifying automation opportunities, building scalable workflows, and delivering solutions that reduce manual effort and improve operational efficiency.
            </p>
            <p>
              With experience in tools like UiPath and working with enterprise systems, I focus not just on automation, but on solving real business problems and delivering measurable impact.
            </p>
          </div>

          <ul className={styles.list}>
            {experiences.map((item, index) => (
              <motion.li 
                key={index} 
                className={styles.listItem}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
              >
                <CheckCircle2 size={20} className={styles.checkIcon} />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          className={styles.imageContent}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Using a styling placeholder block that resembles an abstract tech/dashboard element */}
          <div className={styles.abstractImagePlaceholder}>
            <div className={styles.glowBox}></div>
            <div className={styles.glassPanel}>
               <div className={styles.mockCodeLine} style={{width: '60%'}}></div>
               <div className={styles.mockCodeLine} style={{width: '80%'}}></div>
               <div className={styles.mockCodeLine} style={{width: '40%'}}></div>
               
               <div className={styles.flexMock}>
                 <div className={styles.circle}></div>
                 <div className={styles.mockText}>Process Automated</div>
               </div>
            </div>
            <div className={`${styles.glassPanel} ${styles.glassPanelSmall}`}>
               <div className={styles.successLabel}>Status: Active 🟢</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
