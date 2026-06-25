import styles from "./question.module.scss"
import { useState } from "react"
import Moving_btn from "../../components/Moving_btn/Moving_btn";

export default function Questions_page({setStep}){
    const questions=[
        "Do you love me?",
        "Would you go on a date with me?🌹"
    ]

    const [currentQuestion,setCurrentQuestion]=useState(0);

    const handleYes=()=>{
        if(currentQuestion<questions.length-1){
            setCurrentQuestion(prev=>prev+1);
        }
        else{
            setStep(2);
        };
    }

    return(
        <div className={styles.questions_page}>
            <div className={styles.question_card}>
                <h3 key={currentQuestion} className={styles.current_question}>{questions[currentQuestion]}</h3>
                <div className={styles.btn_container}>
                    <button className={styles.yes_btn} onClick={handleYes}>Yes <span>❤️</span></button>
                    <Moving_btn>No</Moving_btn>
                </div>
            </div>
        </div>
    )
}