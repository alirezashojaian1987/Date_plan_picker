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

    // const handleSubmit=async()=>{
    //     const url="https://script.google.com/macros/library/d/1z7tCecCHXLf-SZcbCymwFs4WQ8e-4WkfCsP8yzN7rp3cLA3juGeKqbC9/2";
    //     try{
    //         const response=await fetch(
    //             url,
    //             {
    //                 method:"POST",
    //                 // headers:{
    //                 //     "Content-Type":"application/json"
    //                 // },

    //                 body:JSON.stringify({
    //                     date:format_date,
    //                     time:date_data.time,
    //                     activity:date_data.activity
    //                 })
    //             }
    //         );

    //         const result=await response.json();
    //         if(result.success){
    //             alert("❤️ Plan sent successfully ❤️");
    //         }
    //     }
    //     catch(error){
    //         console.log(error);
    //         alert("Something went wrong 😢");
    //     }
    // }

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

                <div className={styles.send_badge}>
                    <p>Send a screenshot of our plan 💌</p>
                </div>

                {/* <button
                    className={styles.send_btn}
                    onClick={handleSubmit}
                >
                    Send our plan 💌
                </button> */}
            </div>
        </div>
    )
}