import styles from "./Final.module.scss";

export default function Final_page({date_data}){
    const format_date=date_data.date?.toLocaleDateString(
        "en-US",
        {
            weekday:"long",
            month:"long",
            day:"numeric",
            year:"numeric"
        }
    );

    const handleEmail=()=>{
        console.log(date_data);
        //EmailJs later
    };

    return(
        <div className={styles.Final_page}>
            <div className={styles.summary_card}>
                <h1>It's a date!❤️</h1>
                <p>I'm so excited! Here's the plan:</p>

                <div className={styles.plan_box}>
                    <p>📅 {format_date}</p>
                    <p>🕒 {date_data.time}</p>
                    <p>🎉 {date_data.activity}</p>
                </div>

                <button
                    className={styles.send_btn}
                    onClick={handleEmail}
                >
                    Send our plan 💌
                </button>
            </div>
        </div>
    )
}