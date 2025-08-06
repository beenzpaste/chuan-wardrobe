import styles from "@/styles/About.module.css";

const About = () => {
    return (
        <div className={styles.page}>

            <div className={styles.textbox}>
                <h1 className={styles.h1}>About Chuan</h1>
                <p>Chuān means "to wear" in Mandarin.</p>
                <p>This small project is made to track my clothing items in a digital wardrobe.
                    It was inspired by beepworld and their use of Indyx.
                    It seeks to encourage more intentionality around clothing.
                    Over time, it is meant to return insights into wearing and purchase patterns.</p>
                <p>This is also my first use of React and Strapi CMS.</p>
                <p>I hope to continue improving functionality.</p>
            </div>

            <div className={styles.textbox}>
                <h1 className={styles.h1}>About Beenz</h1>
                <p>Beenz is an alias.</p>
                <p>The person behind Beenz is seeking to improve their programming skills through small projects.</p>
                <p>You can visit their website at <a href="https://beenzpocket.netlify.app/" className={styles.link}>https://beenzpocket.netlify.app</a></p>
            </div>

        </div>
    );
}

export default About;