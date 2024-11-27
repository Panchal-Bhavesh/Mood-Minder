import React, { Fragment, useState } from 'react';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import "./Q2.css";
import artist1 from "../../images/Neha_Kakkar-removebg-preview.png";
import artist2 from "../../images/kumarsanu-removebg-preview.png";
import artist3 from "../../images/sonunigam-removebg-preview.png";
import artist4 from "../../images/Shankar-Mahadevan-Picture.jpg";
import artist5 from "../../images/shreyaghosal-removebg-preview.png";
import artist6 from "../../images/arjitsingh-removebg-preview.png";
import artist7 from "../../images/atif_aslam-removebg-preview.png";
import artist8 from "../../images/lata_mangeskar-removebg-preview.png";

import { useAlert } from "react-alert";

const Q2 = () => {
    const alert = useAlert();

    const history = useHistory();

    const [selectedArtists, setSelectedArtists] = useState([]);

    const artists = [
        { id: "Neha Kakkar", label: "Neha Kakkar", image: artist1, backgroundColor: "mediumpurple" },
        { id: "Kumar Sanu", label: "Kumar Sanu", image: artist2, backgroundColor: "lightblue" },
        { id: "Sonu Nigam", label: "Sonu Nigam", image: artist3, backgroundColor: "lightcoral" },
        { id: "Shankar Mahadevan", label: "Shankar Maha..", image: artist4, backgroundColor: "black" },
        { id: "Shreya Ghoshal", label: "Shreya Ghoshal", image: artist5, backgroundColor: "lightgoldenrodyellow" },
        { id: "Arijit Singh", label: "Arijit Singh", image: artist6, backgroundColor: "lightgreen" },
        { id: "Atif Aslam", label: "Atif Aslam", image: artist7, backgroundColor: "lightpink" },
        { id: "Lata Mangeshkar", label: "Lata Mangeshkar", image: artist8, backgroundColor: "lightskyblue" }

    ];   

    // Function to toggle artist selection
    const toggleArtistSelection = (id) => {         
        setSelectedArtists((prevSelected) =>
            prevSelected.includes(id)
                ? prevSelected.filter((artistId) => artistId !== id)
                : [...prevSelected, id]
        );
    };

    // Function to toggle genre selection
    
    const handleSubmit = () => {
        if (selectedArtists.length === 0) {
            alert.error('Please select at least one artist');
            return;
        }
        else {
            alert.success("Yay! Let’s hop to the next step! 🎉");
            sessionStorage.setItem("ArtistInfo", JSON.stringify(selectedArtists));
            history.push("/q3");
        }
    };

    return (
        <Fragment>
            <div className="containers2">
                <div className="questions2">Choose artists you like!</div>

                <div className="music-optionss2">
                    {artists.map((artist) => (
                        <div
                            key={artist.id}
                            className={`music-options2 ${selectedArtists.includes(artist.id) ? "selected-artist" : ""}`}
                            style={{ backgroundColor: artist.backgroundColor || 'transparent' }}
                            onClick={() => toggleArtistSelection(artist.id)}
                        >
                            <img src={artist.image} alt={artist.id} />
                            <span>{artist.label}</span>
                        </div>
                    ))}
                </div>
                <div className='q2_button'>
                    <a href='/q1'><button className="back-button2">Back</button></a>
                    <button className="next-buttons2" onClick={handleSubmit}>Next</button>
                </div>
            </div>
        </Fragment>
    );
};

export default Q2;
