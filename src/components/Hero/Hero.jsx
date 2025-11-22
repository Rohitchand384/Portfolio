import React from 'react'
import styles from "./Hero.module.css"

export const Hero = () => {
  return (
    <section className={styles.container}>
        <div className={styles.content}>
            <h1 className={styles.title}>Hi, I'm Rohit</h1>
            <p className={styles.description}>I'm frontend developer with 2 years of experience using React JS, HTML, CSS, JS</p>
            <a className={styles.contactBtn} href="mailto:rohitchand384@gmailcom">Contact Me</a>
            <a className={styles.contactBtn} href="../../assets/cv/RCV.pdf" download="Rohit's CV">Resume ↓ </a>
        </div>

        <img className={styles.heroImg} src="../../assets/hero/heroImage.png" alt="My Image" />

        <div className={styles.topBlur}/>
        <div className={styles.topBlur}/>
    </section>
  )
}
