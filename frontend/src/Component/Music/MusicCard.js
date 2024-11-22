import React from "react";
import { Link } from "react-router-dom";
import './MusicCard.css';
const MusicCard = ({ music }) => {
    return (
        <Link className="productCard" to={`/music/${music._id}`}>
            <img src={music.Links} alt={music.name} />
            <p>{music.Song_Name}</p>
            <p>{music.Artist}</p>
            {/* <p>{music.Genre}</p> */}
        </Link>
    )
}

export default MusicCard;