import React, { Fragment, useState } from 'react';
import "./Q1.css";

import punjabi from "../../images/punjabi.png";
import international from "../../images/international.png";
import gujrati from "../../images/gujrati.png";
import marathi from "../../images/marathi.png";
import bangali from "../../images/bangoli.png";

import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import { useAlert } from "react-alert";

const Q1 = () => {

    const history = useHistory()

    const alert = useAlert();

    const [selectedMusic, setSelectedMusic] = useState([]);

    const musicGenres = [
        { id: "Calm", label: "Calm", image: punjabi, backgroundColor: "green" },
        { id: "Motivational", label: "Motivational", image: international, backgroundColor: "blue" },
        { id: "Happy", label: "Happy", image: gujrati , backgroundColor: "red" },
        { id: "Romantic", label: "Romantic", image: marathi, backgroundColor: "yellow" },
        { id: "Energetic", label: "Energetic", image: bangali, backgroundColor: "orange" },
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
                            style={{ backgroundColor: genre.backgroundColor }}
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