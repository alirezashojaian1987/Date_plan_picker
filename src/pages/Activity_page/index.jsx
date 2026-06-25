import { useState } from "react";
import styles from "./Activity.module.scss";
import toast from "react-hot-toast";

export default function Activity_page({ setStep,date_data,set_date_data }){
    const [selected_activity,set_selected_activity]=useState(
        date_data.activity || ""
    );

    const activities=[
        {
            icon:"🍹",
            title:"Drinking date",
            desc:"Let's have something to drink",
        },

        {
            icon:"🍽️",
            title:"Lunch or dinner date",
            desc:"A lovely meal",
        },

        {
            icon:"🎬",
            title:"Movie time",
            desc:"Watch something together",
        },

        {
            icon:"🎮",
            title:"Game time",
            desc:"Let's play s.th"
        },

        {
            icon:"🏆",
            title:"Exercise date",
            desc:"Let's have some exercise together",
        },

        {
            icon:"💬",
            title:"Chat",
            desc:"Let's chat",
        },
    ];

    const [customActivity,setCustomActivity]=useState("");

    const handleNext=()=>{
        if(!selected_activity){
            toast.error("Choose an activity!🥹");
            return;
        }

        set_date_data(prev=>({
            ...prev,
            activity:selected_activity
        }));

        setStep(4);
    }

    return(
        <div className={styles.Activity_page}>
            <h1>What should we do?❤️</h1>
            <div className={styles.activities_grid}>
                {activities.map(activity=>(
                    <div
                        key={activity.title}
                        className={
                            selected_activity===activity.title
                            ? `${styles.card} ${styles.selected}`
                            : styles.card
                        }
                        onClick={()=>set_selected_activity(activity.title)}
                    >
                        <span className={styles.icon}>{activity.icon}</span>
                        <h3>{activity.title}</h3>
                        <p>{activity.desc}</p>
                    </div>
                ))}
            </div>

            <div className={styles.custom_activity}>
                <label>
                    Something else in mind? ✨
                </label>

                <input
                    type="text"
                    value={customActivity}
                    placeholder="Write your idea here..."
                    onChange={(e)=>{
                        setCustomActivity(e.target.value);
                        set_selected_activity(e.target.value);
                    }}
                />
            </div>

            <button
                className={styles.next_btn}
                onClick={handleNext}
            >
                Continue ❤️
            </button>
        </div>
    )
}