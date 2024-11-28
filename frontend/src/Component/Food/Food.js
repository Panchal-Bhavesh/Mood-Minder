import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';

import { getFoodAction, getFoodRecommendations } from '../../actions/reccoAction';
import MetaData from '../Layout/MetaData';
import { useAlert } from 'react-alert';
import FoodCard from './FoodCard';
import './Food.css'
import ReccoLoader from '../Layout/Loader/ReccoLoader';
const Food = () => {
    const dispatch = useDispatch();
    const alert = useAlert();
    // food
    const { recommendations, loading: reccoloading, error } = useSelector(state => state.reccoFood);
    const { food, error: FoodError, loading: foodloading } = useSelector(state => state.food);
    const { user } = useSelector((state) => state.user);

    const capitalize = (str) => {
        if (typeof str !== 'string') return '';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    let user_diet = (user && user.food) ? user.food : "Both"
    // user_diet = capitalize(user_diet);

    //Beverage, Snack, Breakfast, Dessert, Bread, Main Course, Condiment, Starter, Side Dish.   
    let user_meal = (user && user.meal) ? user.meal : "Main Course"
   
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

        if (error) {
            alert.error(error);
        }

        if (FoodError) {
            alert.error(FoodError)
        }

        if (weatherData && weatherData.weather && weatherData.weather[0] && !hasRequestedRecommendations) {
            setHasRequestedRecommendations(true);
        console.log(user_diet, user_meal, weatherData.weather[0].main);

            dispatch(getFoodRecommendations(user_diet, user_meal, weatherData.weather[0].main));
        }

        if(!food?.length){
            dispatch(getFoodAction())
        }
        
    }, [dispatch, alert, error, FoodError, weatherData, hasRequestedRecommendations, user_diet, user_meal]);


    return (
        <Fragment>
            {reccoloading || foodloading ? <ReccoLoader /> : (
                <div>
                    <MetaData title="Food Recommendations" />

                    <div className="foodheader">
                        <div className="vr_food_line1"></div>
                        <h2 className='foodh'>Food Recommendations</h2>
                        <div className="vr_food_line2"></div>
                    </div>

                    <div className='container' id='container'>
                        {Array.isArray(recommendations) && recommendations.length > 0 ? (
                            recommendations.map((item, index) => (
                                <FoodCard key={index} food={item} />

                            ))
                        ) : (
                            <p>No recommendations available.</p>
                        )}
                    </div> 
                    <div className="foodheader">
                        <div className="vr_food_line1"></div>
                        <h2 className='foodh'>Food</h2>
                        <div className="vr_food_line2"></div>
                    </div>
                    <div className='container' id='container'>
                        {Array.isArray(food) && food.length > 0 ? (
                            food.map((item, index) => (
                                <FoodCard key={index} food={item} />

                            ))
                        ) : (
                            <p>No Food available.</p>
                        )}
                    </div>
                </div>
            )}
        </Fragment>
    );
};

export default Food;
