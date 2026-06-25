import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import styles from "./DateTime.module.scss";
import toast from "react-hot-toast";

export default function DateTime_page({ setStep,date_data,set_date_data }){
    const [selectedDate,setSelectedDate]=useState(date_data.date || new Date());
    const [selectedTime,setSelectedTime]=useState(date_data.time || "");
    const times=[
        {
            title:"☀️Morning",
            desc:"Some exercise together maybe?",
        },

        {
            title:"🌤Afternoon",
            desc:"Lunch & stroll",
        },

        {
            title:"🌆Evening",
            desc:"Dinner & vibes",
        },

        {
            title:"🌙Late night",
            desc:"Let's have a chat",
        },
    ];

    const handleNext=()=>{
        if(!selectedTime){
            toast.error("Please choose a time babe🥹");
            return;
        }

        set_date_data(prev=>({
            ...prev,
            date:selectedDate,
            time:selectedTime,
        }));

        setStep(3);
    };

    return(
        <div className={styles.DateTime_page}>
            <h1>When should be our date?</h1>
            <div className={styles.content}>
                <div className={styles.calendar_wrapper}>
                    <Calendar
                        value={selectedDate}
                        onChange={setSelectedDate}
                    />
                </div>

                <div className={styles.time_container}>
                    <h3>What time?</h3>
                    {times.map(time=>(
                        <button
                            key={time.title}
                            className={
                                selectedTime===time.title ? `${styles.time_card} ${styles.selected_time}`
                                :styles.time_card
                            }

                            onClick={()=>setSelectedTime(time.title)}
                        >
                            <span>{time.title}</span>
                            <small>{time.desc}</small>
                        </button>
                    ))}
                </div>
            </div>
            
            <button
                className={styles.next_btn}
                onClick={handleNext}
            >
                Next💖
            </button>
        </div>
    )
}