import React from "react";
import { useLocation } from "react-router-dom";
import './MusicDetails.css';

const MusicDetails = () => {
    const location = useLocation(); 

    if (!location.state || !location.state.music) {
        return <div>Error: No music data available.</div>;
    }

    const { music } = location.state;  

    return (
        <div className="music-details">
            <h1>{music.Song_Name}</h1>
            <img src={music.Links} alt={music.Song_Name} height={300} />
            <div>
                <p><b>Artist:</b> {music.Artist}</p>
                <p><b>Genre:</b> {music.Genre}</p>
            </div>
            
            <a 
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(music.Song_Name + ' song')}`} 
                target="_blank" 
                rel="noopener noreferrer"
            >
                <button>Click to Play Song</button>

            
            </a>
        </div>
    );
};

export default MusicDetails;
