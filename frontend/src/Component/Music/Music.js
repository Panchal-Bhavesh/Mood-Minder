import React, { Fragment, useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { getSongRecommendations, getMusicAction } from '../../actions/reccoAction';
import MetaData from '../Layout/MetaData';
import { useAlert } from 'react-alert';
import MusicCard from './MusicCard';
import "./MusicCard.css";
import ReccoLoader from '../Layout/Loader/ReccoLoader';

const Music = () => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { recommendations, loading: reccoloading, error } = useSelector(state => state.reccoMusic);
    const { music, loading: music_loading, error: music_error } = useSelector(state => state.music);

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);

    const API_KEY = "4e709302cce31bbceeb45e98792b0f7b";

    const fetchWeatherByCoords = async (lat, lon) => {
        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
            );
            setWeatherData(response.data);
        } catch (error) {
            console.error("Error fetching weather data by coordinates", error);
            alert.error("Error fetching weather data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (error) {
            alert.error(error);
        }

        if (music_error) {
            alert.error(music_error);
        }

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    fetchWeatherByCoords(latitude, longitude);
                },
                (error) => {
                    console.error("Error getting location:", error);
                    setLoading(false);
                }
            );
        } else {
            console.log("Geolocation is not supported by this browser.");
            setLoading(false);
        }

        // Dispatch song recommendations only after weather data is available
        if (weatherData && weatherData.weather && !recommendations?.length) {
            dispatch(getSongRecommendations('Happy', weatherData.weather[0].main)); // Example mood and weather
        }

        if (!music?.length) {
            dispatch(getMusicAction());
        }
    }, [dispatch, alert, error, music_error, recommendations, music, weatherData]);

    return (
        <Fragment>
            {loading || music_loading || reccoloading ? <ReccoLoader /> : (
                <div>
                    <MetaData title="Music Recommendations" />
                    <h2>Music Recommendations</h2>

                    <div className='container' id='container'>
                        {Array.isArray(recommendations) && recommendations.length > 0 ? (
                            recommendations.map((item, index) => (
                                <MusicCard key={index} music={item} />
                            ))
                        ) : (
                            <p>No recommendations available.</p>
                        )}
                    </div>

                    <h2>Music</h2>
                    <div className='container' id='container'>
                        {Array.isArray(music) && music.length > 0 ? (
                            music.map((item, index) => (
                                <MusicCard key={index} music={item} />
                            ))
                        ) : (
                            <p>No Music available.</p>
                        )}
                    </div>
                </div>
            )}
        </Fragment>
    );
};

export default Music;