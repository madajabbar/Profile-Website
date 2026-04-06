'use client';
import styles from './CTA.module.css';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Linkedin } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function CTA() {
  return (
    <section id="contact" className={`section ${styles.ctaSection}`}>
      <div className={`container ${styles.ctaContainer}`}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>Work with Madajabbar Palapa Hakim</h2>
          <p className={styles.description}>
            Get a free automation analysis and discover how much time and cost you can save.
          </p>
          
          <div className={styles.btnGroup}>
            <a href={`https://wa.me/${siteConfig.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className={`${styles.mainBtn} pulse-glow`}>
              <MessageSquare size={20} />
              Get Free Automation Analysis
            </a>
            
            <a href={`mailto:${siteConfig.contact.email}`} className={styles.secBtn}>
              <Mail size={20} />
              Email
            </a>

            <a href={siteConfig.contact.linkedin} target="_blank" rel="noopener noreferrer" className={styles.secBtn}>
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
          <p className={styles.urgencyText} style={{marginTop: '1.5rem', color: '#ef4444', fontSize: '0.9rem', fontWeight: 600}}>
            *Limited slot this week
          </p>
        </motion.div>
      </div>
    </section>
  );
}
