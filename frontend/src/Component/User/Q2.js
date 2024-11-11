import React, { Fragment, useState } from 'react';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import "./Q2.css";
import artist1 from "../../images/artist1.png";
import artist2 from "../../images/artis2.png";
import artist3 from "../../images/artist3.png";
import artist4 from "../../images/artist4.png";
import artist5 from "../../images/artist5.png";
import artist6 from "../../images/artist6.png";
import artist7 from "../../images/artist7.png";
import { useAlert } from "react-alert";

const Q2 = () => {
    const alert = useAlert();

    const history = useHistory();

    const [selectedArtists, setSelectedArtists] = useState([]);
    const [selectedGenres, setSelectedGenres] = useState([]);

    const genres = ["For You", "Hindi", "Punjabi", "International"];
    const artists = [
        { id: "artist1", image: artist1 },
        { id: "artist2", image: artist2 },
        { id: "artist3", image: artist3 },
        { id: "artist4", image: artist4 },
        { id: "artist5", image: artist5 },
        { id: "artist6", image: artist6 },
        { id: "artist7", image: artist7 },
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
    const toggleGenreSelection = (genre) => {
        setSelectedGenres((prevSelected) =>
            prevSelected.includes(genre)
                ? prevSelected.filter((g) => g !== genre)
                : [...prevSelected, genre]
        );
    };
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
                <div className="questions2">Choose three or more artists you like!</div>

                {/* <div className="type-options2">
                    {genres.map((genre) => (
                        <button
                            key={genre}
                            className={`forus2 ${selectedGenres.includes(genre) ? "selected-genre" : ""}`}
                            onClick={() => toggleGenreSelection(genre)}
                        >
                            {genre}
                        </button>
                    ))}
                </div> */}

                <div className="music-optionss2">
                    {artists.map((artist) => (
                        <div
                            key={artist.id}
                            className={`music-options2 ${selectedArtists.includes(artist.id) ? "selected-artist" : ""}`}
                            onClick={() => toggleArtistSelection(artist.id)}
                        >
                            <img src={artist.image} alt={artist.id} />
                        </div>
                    ))}
                </div>
                <a href='/register'><button className="back-button2">Back</button></a>
                <button className="next-buttons2" onClick={handleSubmit}>Next</button>
            </div>
        </Fragment>
    );
};

export default Q2;
