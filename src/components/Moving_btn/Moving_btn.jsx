import styles from "./Moving_btn.module.scss";
import { useState, useRef } from "react";

export default function Moving_btn({ children }){

    const buttonRef=useRef(null);

    const [btnPosition, setBtnPosition]=useState(null);

    const getRandomPosition=()=>{
        const buttonWidth=70;
        const buttonHeight=40;
        const margin=20;
        let x;
        let y;
        do{
            x=
                Math.random() *
                (window.innerWidth - buttonWidth - margin * 2) +
                margin;

            y=
                Math.random() *
                (window.innerHeight - buttonHeight - margin * 2) +
                margin;

        } 
        while(
            btnPosition &&
            Math.abs(x - btnPosition.x) < 150 &&
            Math.abs(y - btnPosition.y) < 100
        );
        return { x, y };
    };

    const moveBtn=()=>{
        if (!buttonRef.current) return;

        if (!btnPosition){
            const rect = buttonRef.current.getBoundingClientRect();
            setBtnPosition({
                x: rect.left,
                y: rect.top
            });

            requestAnimationFrame(()=>{
                requestAnimationFrame(()=>{
                    setBtnPosition(getRandomPosition());
                });
            });
            return;
        }
        setBtnPosition(getRandomPosition());
    };

    return(
        <button
            ref={buttonRef}
            className={styles.no_btn}
            onMouseEnter={moveBtn}
            onTouchStart={moveBtn}
            style={
                btnPosition
                    ? {
                        position: "fixed",
                        left: `${btnPosition.x}px`,
                        top: `${btnPosition.y}px`
                    }
                    : {}
            }
        >
            {children}
        </button>
    );
}