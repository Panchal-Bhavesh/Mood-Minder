import React, { Fragment, useEffect } from "react";
import MetaData from "../Layout/MetaData";
import { useDispatch, useSelector } from "react-redux";
import { useAlert } from "react-alert";
import { clearErrors, listActivityAction } from "../../actions/activityAction";
import { getRecommendations, activityFuncAction } from '../../actions/reccoAction';
import "./Activity.css"
import ActivityCard from './ActivityCard';
import ReccoLoader from "../Layout/Loader/ReccoLoader";
import { useState } from "react";
import axios from "axios";

const Activity = () => {
    const dispatch = useDispatch();
    const alert = useAlert();

     // activity, weather
     const { recommendations, loading: reccoloading, error: reccoError } = useSelector(state => state.reccoActivity);
     const { activity, error: activityError, loading: activityloading } = useSelector((state) => state.activityData);
    //  const { activities, error, loading: acloading } = useSelector((state) => state.activities);
     const { user } = useSelector((state) => state.user);
 
     const capitalize = (str) => {
        if (typeof str !== 'string') return '';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    let user_activity = (user && user.activity) ? user.activity : "Indoor"
    user_activity = capitalize(user_activity); 
    console.log(user_activity);

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [hasRequestedRecommendations, setHasRequestedRecommendations] = useState(false);

    const API_KEY = "4e709302cce31bbceeb45e98792b0f7b";

    const fetchWeatherByCoords = async (lat, lon) => {
        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
            );
            if (response && response.data) {
                setWeatherData(response.data);
            } else {
                throw new Error("Weather data not found in response");
            }
        } catch (error) {
            console.error("Error fetching weather data by coordinates", error);
            alert.error("Error fetching weather data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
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

        if(!activity?.length){
            dispatch(activityFuncAction());
        }


        // if(!activities?.length){ 
        //     dispatch(listActivityAction());
        // }

        if (weatherData && weatherData.weather && weatherData.weather[0] && !hasRequestedRecommendations) {
            setHasRequestedRecommendations(true);
            dispatch(getRecommendations(user_activity, weatherData.weather[0].main));
        }

        // if (error) {
        //     alert.error(error.message || "Something went wrong!");
        //     dispatch(clearErrors());
        // }
    
        if (activityError) {
            alert.error(activityError.message || "Something went wrong with activity data!");
            dispatch(clearErrors());
        }
    
        if (reccoError) {
            alert.error(reccoError.message || "Something went wrong with recommendations!");
            dispatch(clearErrors());
        }
    
    },[dispatch,alert,reccoError,activityError,weatherData,hasRequestedRecommendations])
    return(
        <Fragment>
            {reccoloading  || activityloading ? <ReccoLoader /> : (
                <div>
                    <MetaData title={"Activity"} />
                    <div className="activityheader">
                        <div className="vr_activity_line1"></div>
                        <h2 className='activityh'>Activity Recommendations</h2>
                        <div className="vr_activity_line2"></div>
                    </div>
                    <div className='container' id='container'>
                        {Array.isArray(recommendations) && recommendations.length > 0 ? (
                            recommendations.map((item, index) => (
                                <ActivityCard key={index} activity={item} />
                            ))
                        ) : (   
                            <p>No recommendations available.</p>
                        )}
                    </div>
                    <div className="activityheader">
                        <div className="vr_activity_line1"></div>
                        <h2 className='activityh'>Activity</h2>
                        <div className="vr_activity_line2"></div>
                    </div>
                    <div className='container' id='container'>
                        {Array.isArray(activity) && activity.length > 0 ? (
                            activity.map((item, index) => (
                                <ActivityCard key={index} activity={item} />
                            ))
                        ) : (
                            <p>No Activity available.</p>
                        )}
                    </div>
                    {/* <div className="container" id="container">
                        {activities && activities.map((item, index) => (
                            <ActivityCard key={index} activity={item} />
                        ))}
                    </div>   */}
                </div>
            )}
        </Fragment>
    )
}

export default Activity;