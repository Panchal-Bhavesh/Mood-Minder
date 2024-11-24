import React from "react";
import { Link } from "react-router-dom";
import './MusicCard.css';
const MusicCard = ({ music }) => {
    return (
        <Link className="productCard" to={{
            pathname: `/music/${music.Song_Name}`, 
            state: { music }  
        }}>
            <img src={music.Links} alt={music.Song_Name} />
            <p>{music.Song_Name}</p>
            <p>{music.Artist}</p>
            {/* <p>{music.Genre}</p> */}
        </Link>
    )
}

export default MusicCard;