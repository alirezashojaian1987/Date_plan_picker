import { useState } from 'react'

import Welcome_page from "./pages/Welcome_page";
import Questions_page from "./pages/Questions_page";
import DateTime_page from "./pages/DateTime_page";
import Activity_page from "./pages/Activity_page";
import Final_page from "./pages/Final_page";

import './App.css'

function App(){
  const [step,setStep]=useState(0);
  return(
    <>
      {step===0 && <Welcome_page setStep={setStep}/>}
      {step===1 && <Questions_page setStep={setStep}/>}
      {step===2 && <DateTime_page setStep={setStep}/>}
      {step===3 && <Activity_page setStep={setStep}/>}
      {step===4 && <Final_page setStep={setStep}/>}
    </>
  )
}

export default App
