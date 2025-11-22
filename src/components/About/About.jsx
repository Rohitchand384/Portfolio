import React from 'react'
import styles from "./About.module.css";

export const About = () => {
    return (
        <section className={styles.container} id="about">
            <h2 className={styles.title}>About</h2>

            <div className={styles.content}>
                <img className={styles.aboutImage} src="../../assets/about/aboutImage.png" alt="About Image" />

                <ul className={styles.aboutItems}>

                    <li className={styles.aboutItem}>
                        <img src="../../assets/about/cursorIcon.png" alt="Cursor Image" />
                        <div className={styles.aboutItemText}>
                            <h3>Frontend Developer</h3>
                            <p>I'm a frontend  developer with experience in building responsive and optimized sites</p>
                        </div>
                    </li>

                    <li className={styles.aboutItem}>
                        <img src="../../assets/about/serverIcon.png" alt="Server Image" />
                        <div className={styles.aboutItemText}>
                            <h3>Data Analyst</h3>
                            <p>
                                I have worked on multiple projects using Data Science, Machine Learning and Python with tools and library like Jupyter Notebook, Spyder, Pandas, Matplotlib, etc.
                            </p>
                        </div>
                    </li>

                    <li className={styles.aboutItem}>
                        <img src="../../assets/about/eleIcon.png" alt="Electronics Image" />
                        <div className={styles.aboutItemText}>
                            <h3>Electronics Engineer</h3>
                            <p>
                                I have studied and worked on multiple projects related to IoT using SENSEnuts platform, arduino etc..
                            </p>
                        </div>
                    </li>

                </ul>
            </div>
        </section>
    )
}
