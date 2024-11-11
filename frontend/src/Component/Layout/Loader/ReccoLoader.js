import React, { useEffect, useRef } from "react";
import "./ReccoLoader.css"; // Make sure to create this CSS file

import physical from "../../../images/physical.png";
import love from "../../../images/love-song.png";
import burger from "../../../images/burger.png";
import music from "../../../images/music_16387789.png";
import ramen from "../../../images/ramen.png";

const ReccoLoader = () => {
    const emojisRef = useRef([]);
    const textsRef = useRef([]);
    let currentIndex = 0;

    useEffect(() => {
        const intervalId = setInterval(() => {
            if (emojisRef.current[currentIndex]) {
                emojisRef.current[currentIndex].classList.remove('active');
                textsRef.current[currentIndex].classList.remove('text-active');
            }

            currentIndex = (currentIndex + 1) % emojisRef.current.length;

            if (emojisRef.current[currentIndex]) {
                emojisRef.current[currentIndex].classList.add('active');
                textsRef.current[currentIndex].classList.add('text-active');
            }
        }, 1500); // Change emoji and text every 1.5 seconds

        return () => clearInterval(intervalId); // Cleanup on unmount
    }, []);
 
    return (
        <div className="loader-container">
            <div className="loader">
                {[physical, love, burger, music, ramen].map((src, index) => (
                    <div
                        className={`emoji ${index === 0 ? 'active' : ''}`}
                        ref={el => emojisRef.current[index] = el}
                        key={index}
                    >
                        <img src={src} alt={`emoji ${index}`} />
                    </div>
                ))}
            </div>
            <div className="Massage">
                {[
                    "Good things are on the way 🎉",
                    "Patience is a virtue 😀",
                    "Great things take time ✨",
                    "Your wait will be worth it 🚀",
                    "We're almost there! 🎉"
                ].map((text, index) => (
                    <div
                        className={`loading-text ${index === 0 ? 'text-active' : ''}`}
                        ref={el => textsRef.current[index] = el}
                        key={index}
                    >
                        {text}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReccoLoader;
