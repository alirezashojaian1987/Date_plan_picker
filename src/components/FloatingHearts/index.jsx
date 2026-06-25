import { FaHeart } from "react-icons/fa";
import styles from "./FloatingHearts.module.scss";

const hearts = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    duration: `${8 + Math.random() * 10}s`,
    delay: `${Math.random() * 8}s`,
    size: `${12 + Math.random() * 24}px`,
}));

export default function FloatingHearts() {
    return (
        <div className={styles.hearts_container}>
            {hearts.map((heart) => (
                <FaHeart
                    key={heart.id}
                    className={styles.heart}
                    style={{
                        left: heart.left,
                        animationDuration: heart.duration,
                        animationDelay: heart.delay,
                        fontSize: heart.size,
                    }}
                />
            ))}
        </div>
    );
}