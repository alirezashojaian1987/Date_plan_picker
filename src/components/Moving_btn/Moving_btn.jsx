import styles from "./Moving_btn.module.scss";
import { useState } from "react";

export default function Moving_btn({ children }) {

    const [btn_position,set_btn_position]=useState(null);

    const move_btn=()=>{
        const buttonWidth=70;
        const buttonHeight=40;
        const margin=20;
        let x;
        let y;
        do{
            x=
                Math.random()*
                (window.innerWidth - buttonWidth - margin * 2) + margin;

            y=
                Math.random()*
                (window.innerHeight - buttonHeight - margin * 2) + margin;

        }
        while(
            btn_position &&
            Math.abs(x-btn_position.x)<150 &&
            Math.abs(y-btn_position.y)<100
        );

        set_btn_position({ x, y });
    };

    return (
        <button
            className={styles.no_btn}
            onMouseEnter={move_btn}
            onTouchStart={move_btn}
            style={
                btn_position
                    ?{
                        position: "fixed",
                        left: `${btn_position.x}px`,
                        top:`${btn_position.y}px`
                    }
                    :{}
            }
        >
            {children}
        </button>
    );
}