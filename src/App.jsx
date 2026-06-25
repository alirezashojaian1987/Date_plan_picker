import { useState } from 'react'

import Welcome_page from "./pages/Welcome_page";
import Questions_page from "./pages/Questions_page";
import DateTime_page from "./pages/DateTime_page";
import Activity_page from "./pages/Activity_page";
import Final_page from "./pages/Final_page";
import styles from "./App.module.scss";
import FloatingHearts from "./components/FloatingHearts";

function App(){
  const [step,setStep]=useState(0);
  const [date_data,set_date_data]=useState({
    date:null,
    time:"",
    activity:"",
  });

  return(
    <div className={styles.App_container}>
      <FloatingHearts/>
      {step===0 && <Welcome_page setStep={setStep}/>}
      {step===1 && <Questions_page setStep={setStep}/>}
      {step===2 && <DateTime_page setStep={setStep} date_data={date_data} set_date_data={set_date_data} />}
      {step===3 && <Activity_page setStep={setStep} date_data={date_data} set_date_data={set_date_data} />}
      {step===4 && <Final_page date_data={date_data}/>}
    </div>
  )
}

export default App
