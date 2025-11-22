import React from 'react'
import education from "../../data/education.json"
import styles from "./Education.module.css";

export const Education = () => {
    return (
        <section className={styles.container} id='education'>

            <h2 className={styles.title}>Education</h2>
            <div className={styles.content}>

                <img className={styles.bookImage} src="../../assets/education/book.png" alt="Book Icon" />

                <ul className={styles.education}>
                    {
                        education.map((educationItem, id) => {
                            return <li className={styles.educationItem} key={id}>
                                <img src={`../../assets/${educationItem.imageSrc}`} alt={`${educationItem.inst} Logo`} />
                                <div className={styles.educationItemDetails}>
                                    <h3>{educationItem.degree}</h3>

                                    <h4>{educationItem.dept} <br /> {educationItem.inst}</h4>
                                    
                                    <p>{`${educationItem.startDate} - ${educationItem.endDate}`}</p>
                                </div>

                            </li>
                        })
                    }
                </ul>


            </div>

        </section>
    )
}
