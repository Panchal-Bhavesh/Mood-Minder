import React, { Fragment, useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { getSongRecommendations, getMusicAction, setReccommendations } from '../../actions/reccoAction';import MetaData from '../Layout/MetaData';
import { useAlert } from 'react-alert';
import MusicCard from './MusicCard';
import "./Music.css";
import ReccoLoader from '../Layout/Loader/ReccoLoader';

const Music = () => {
    const dispatch = useDispatch();
    const alert = useAlert();

    const { recommendations, loading: reccoloading, error } = useSelector(state => state.reccoMusic);
    const { music, loading: music_loading, error: music_error } = useSelector(state => state.music);
    const { user } = useSelector((state) => state.user);

    const user_music = (user && user.music) ? user.music : "Romantic,Calm,Happy";
    const user_artist = (user && user.artist) ? user.artist : "Atif Aslam,Lata Mangeshkar";

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [hasRequestedRecommendations, setHasRequestedRecommendations] = useState(false);  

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
        // Handle errors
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

        if (!music?.length) {
            dispatch(getMusicAction());
        }

        if (weatherData && weatherData.weather && !hasRequestedRecommendations && !recommendations?.length) {
            setHasRequestedRecommendations(true); 

            console.log("Requesting song recommendations...");
            console.log(user_music,user_artist, weatherData.weather[0].main)
            dispatch(getSongRecommendations(user_music, user_artist, weatherData.weather[0].main));
        }
    }, [dispatch, alert, error, music_error, recommendations, music, weatherData, user_music, user_artist, hasRequestedRecommendations,]);

    useEffect(() => {   
        updateRecommendations();
    }, [recommendations, music]);

    const updateRecommendations = () => {
        if (recommendations?.recommendations?.length && music?.length) {
            dispatch(setReccommendations(recommendations.recommendations, music));
        }

    };

    return (
        <Fragment>
            {loading || music_loading || reccoloading ? <ReccoLoader /> : (
                <div>
                    <MetaData title="Music Recommendations" />

                    <div className="musicheader">
                        <div className="vr_music_line1"></div>
                        <h2 className='musich'>Music Recommendations</h2>
                        <div className="vr_music_line2"></div>
                    </div>
                    
                    <div className='container' id='container'>
                        {recommendations && recommendations.recommendations && recommendations.recommendations.length > 0 ? (
                            recommendations.recommendations.map((item, index) => (
                                <MusicCard key={index} music={item} />
                            ))
                        ) : (
                            <p>No recommendations available.</p>
                        )}
                    </div>

                    <div className="musicheader">
                        <div className="vr_music_line1"></div>
                        <h2 className='musich'>Music</h2>
                        <div className="vr_music_line2"></div>
                    </div>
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