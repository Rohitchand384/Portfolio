import React from 'react'
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <footer id="contact" className={styles.container}>
        <div className={styles.text}>
            <h2>Contact</h2>
            <p>Feel free to reach out!!</p>
        </div>

        <ul className={styles.links}>
            <li className={styles.link}>
                <img src="../../assets/contact/emailIcon.png" alt="Email Icon" />
                <a href="mailto:rohitchand384@gmail.com">rohitchand384@gmail.com</a>
            </li>

            <li className={styles.link}>
                <img src="../../assets/contact/linkedinIcon.png" alt="Linkedin Icon" />
                <a href="https://www.linkedin.com/in/rohit-chand-83ba64220">Linkedin</a>
            </li>

            <li className={styles.link}>
                <img src="../../assets/contact/githubIcon.png" alt="Github Icon" />
                <a href="https://github.com/Rohitchand384">Github</a>
            </li>

        </ul>

    </footer>
  )
}
