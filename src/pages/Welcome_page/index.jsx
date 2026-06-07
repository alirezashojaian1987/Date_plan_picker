import styles from "./welcome.module.scss";

export default function Welcome_page({setStep}){
    return(
        <div className={styles.welcome_page}>
            <div className={styles.welcome_card}>
                <h2>To my lovely dearest Shirin❤️</h2>
                <button onClick={()=>setStep(1)}>Start</button>
            </div>
        </div>
    )
}