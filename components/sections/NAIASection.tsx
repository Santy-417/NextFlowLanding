'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { hero } from '@/data/hero'
import { ChatInterface } from './hero/ChatInterface'
import styles from './hero/Studio.module.css'

export function NAIASection() {
  const reduce = useReducedMotion()
  return (
    <div className={styles.studio}>
      <section id="naia" aria-labelledby="demo-title" className={styles.demo}>
        <motion.div
          initial={{ opacity: 0.45, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reduce ? 0 : 0.55 }}
        >
          <h2 id="demo-title">{hero.heading}</h2>
          <p>{hero.intro}</p>
          <div className={styles.chat}><ChatInterface /></div>
        </motion.div>
      </section>
    </div>
  )
}
