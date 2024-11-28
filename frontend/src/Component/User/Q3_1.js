import React, { Fragment, useState } from 'react';
import './Q3_1.css';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import { useAlert } from "react-alert";

import MainCourse from "../../images/maincourse.jpg";
import Dessert from "../../images/Dessert.jpg";
import Snack from "../../images/Snack.jpg";
import Starter from "../../images/Starter.jpg";
import Breakfast from "../../images/Breakfast.jpg";

const Q3_1 = () => {

    const alert = useAlert();
    const history = useHistory();

    const [selectedArtists, setSelectedArtists] = useState([]);

    const artists = [
        { id: "Main Course", label:"Main Course", image: MainCourse, backgroundColor: "mediumorchid" },
        { id: "Dessert", label:"Dessert", image: Dessert, backgroundColor: "peru" },
        { id: "Snack", label:"Snack", image: Snack, backgroundColor: "mediumseagreen" },
        { id: "Starter", label:"Starter", image: Starter, backgroundColor: "moccasin" },
        { id: "Breakfast", label:"Breakfast", image: Breakfast, backgroundColor: "paleturquoise" }
    ];

    // Function to toggle artist selection
    const toggleArtistSelection = (id) => {
        setSelectedArtists((prevSelected) =>
            prevSelected.includes(id)
                ? prevSelected.filter((artistId) => artistId !== id)
                : [...prevSelected, id]
        );
    };

    const handleSubmit = () => {
        if (selectedArtists.length === 0) {
            alert.error('Please select at least one meal');
            return;
        }
        else {
            alert.success("Onward to the final step! 🌈");
            sessionStorage.setItem("MealInfo",  JSON.stringify(selectedArtists));
            history.push("/q5");
        }
    }

    return (
        <Fragment>
            <div className="containers2">
                <div className="questions2">Choose meals you like!</div>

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
                <div>
                    <a href='/q3'><button className="back-button2">Back</button></a>
                    <button className="next-buttons2" onClick={handleSubmit}>Next</button>
                </div>
            </div>
        </Fragment>
    );
};

export default Q3_1;
