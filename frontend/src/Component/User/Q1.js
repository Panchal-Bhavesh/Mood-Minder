import React, { Fragment, useState } from 'react';
import "./Q1.css";
import hindi from "../../images/Hindi.png";
import punjabi from "../../images/punjabi.png";
import international from "../../images/international.png";
import gujrati from "../../images/gujrati.png";
import marathi from "../../images/marathi.png";
import bangali from "../../images/bangoli.png";
import telugu from "../../images/telugo.png";
import tamil from "../../images/tamil.png";
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import { useAlert } from "react-alert";

const Q1 = () => {

    const history = useHistory()

    const alert = useAlert();

    const [selectedMusic, setSelectedMusic] = useState([]);

    const musicGenres = [
        { id: "hindi", label: "Hindi", image: hindi },
        { id: "punjabi", label: "Punjabi", image: punjabi },
        { id: "international", label: "International", image: international },
        { id: "gujrati", label: "Gujrati", image: gujrati },
        { id: "marathi", label: "Marathi", image: marathi },
        { id: "bangali", label: "Bengali", image: bangali },
        { id: "telugu", label: "Telugu", image: telugu },
        { id: "tamil", label: "Tamil", image: tamil }
    ];

    const toggleMusicSelection = (id) => {
        if (selectedMusic.includes(id)) {
            setSelectedMusic(selectedMusic.filter((item) => item !== id));
        } else {
            setSelectedMusic([...selectedMusic, id]);
        }
    };



    const handleSubmit = () => {    
        if (selectedMusic.length === 0) {
            alert.error('Please select at least one music genre');
            return;
        }
        else{
            alert.success("Awesome sauce! Your music is all set!🌈");
            sessionStorage.setItem("MusicInfo", JSON.stringify(selectedMusic));
            history.push("/q2");
        }
    };


    return (
        <Fragment>
            <div className="container_music">
                <div className="question">What kind of music do you prefer?</div>
                <div className="music-options">
                    {musicGenres.map((genre) => (
                        <button
                            key={genre.id}
                            className={`music-option ${selectedMusic.includes(genre.id) ? "selected" : ""}`}
                            onClick={() => toggleMusicSelection(genre.id)}
                        >
                            <img src={genre.image} alt={genre.label} />
                            <span>{genre.label}</span>
                        </button>
                    ))}
                </div>
                <a href='/register'><button className="back-button">Back</button></a>
                <button className="next-button" onClick={handleSubmit}>Next</button>
            </div>
        </Fragment>
    );
};

export default Q1;