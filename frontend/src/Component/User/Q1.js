import React, { Fragment, useState } from 'react';
import "./Q1.css";

import calm from "../../images/q1_calm.jpg";
import energetic from "../../images/q1_Energetic.jpg";
import happy from "../../images/q1_happy.jpg";
import motivational from "../../images/q1_Motivational.jpg";
import romentic from "../../images/q1_romentic.jpg";

import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import { useAlert } from "react-alert";

const Q1 = () => {

    const history = useHistory()

    const alert = useAlert();

    const [selectedMusic, setSelectedMusic] = useState([]);

    const musicGenres = [
        { id: "Calm", label: "Calm", image: calm, backgroundColor: "darkseagreen "},
        { id: "Motivational", label: "Motivational", image: motivational, backgroundColor: "darksalmon" },
        { id: "Happy", label: "Happy", image: happy , backgroundColor: "deepskyblue" },
        { id: "Romantic", label: "Romantic", image: romentic, backgroundColor: "hotpink" },
        { id: "Energetic", label: "Energetic", image: energetic, backgroundColor: "mediumpurple" },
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
                {/* <a href='/register'><button className="back-button">Back</button></a> */}
                <button className="next-button" onClick={handleSubmit}>Next</button>
            </div>
        </Fragment>
    );
};

export default Q1;